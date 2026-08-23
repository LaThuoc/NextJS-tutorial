"use client"
import {createContext, useContext, useState, useEffect} from 'react'

export interface CartItem {
    sku: string;
    name: string;
    color: string;
    size: number;
    price: number;
    quantity: number
    stock: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void
    removeFromCart:(sku: string) => void
    updateQuantity: (sku: string, quantity: number) => void
    totalItems: number;
    totalPrice: number;
    isLoaded: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({children}: {children: React.ReactNode}){
    const [cart, setCart] = useState<CartItem[]>([])
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        const saveCart = localStorage.getItem('shopping_cart');
        if(saveCart){
            try{
                setCart(JSON.parse(saveCart))
            }catch(error){
                console.error("Lỗi đọc giỏ hàng từ localStorage:", error)
            }
        }
        setIsLoaded(true)
    },[])

    useEffect(() => {
        if(isLoaded){
            localStorage.setItem("shopping_cart", JSON.stringify(cart))
        }
    },[cart, isLoaded])

    const addToCart = (newItem: CartItem) => {
        setCart((prevCart) => {
            const isExisting = prevCart.findIndex((item) => item.sku === newItem.sku)
            if(isExisting > -1){
                return prevCart.map((item, index) => {
                    if(index === isExisting){
                        const newQty = Math.min(item.quantity + newItem.quantity, item.stock)
                        return {...item, quantity: newQty}
                    }
                    return item
                })
            }
            return [...prevCart, newItem]
        })
    }
    const removeFromCart = (sku: string) => {
        setCart((prevCart) => prevCart.filter((item) => item.sku !== sku))
    }
    const updateQuantity = (sku: string, quantity: number) => {
        const newQuantity = Math.max(1, quantity)
        setCart((prevCart) =>
            prevCart.map((item) => item.sku === sku ? {...item, quantity: Math.min(newQuantity, item.stock)}: item)
        
        )
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalItems,
        totalPrice,
        isLoaded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart phải được sử dụng bên trong <CartProvider>");
  }
  return context;
};
