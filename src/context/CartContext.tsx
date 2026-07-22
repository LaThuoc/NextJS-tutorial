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
                const updatedCart = [...prevCart]
                const currentQty = updatedCart[isExisting].quantity
                const maxStock = updatedCart[isExisting].stock

                updatedCart[isExisting].quantity = Math.min(currentQty + newItem.quantity, maxStock)
            }
        })
    }
}

