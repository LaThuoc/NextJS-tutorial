import {create} from 'zustand'
import {persist, createJSONStorage} from "zustand/middleware"

export interface CartItem {
    sku: string;
    name: string;
    color: string;
    size: number;
    price: number;
    quantity: number;
    stock: number;
}

interface CartState {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (sku: string) => void;
    updateQuantity: (sku: string, quantity: number) => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            cart: [],
            addToCart: (newItem) => {
                set((state) => {
                    const isExisting = state.cart.findIndex((item) => item.sku === newItem.sku)
                    if(isExisting > -1){
                        return {
                            cart: state.cart.map((item, index) => {
                                if(index === isExisting) {
                                    const newQuantity = Math.min(newItem.quantity + item.quantity, item.stock)
                                    return {...item, quantity: newQuantity}
                                }   
                                return item
                            })
                        }
                    }
                    return {cart: [...state.cart, newItem]}
                })
            },
            removeFromCart: (sku) => {
                set((state) => ({
                    cart: state.cart.filter((item) => item.sku !== sku)
                }))
            },
            updateQuantity: (sku, quantity) => {
                const validQuantity =  Math.max(1, quantity)
                set((state) => ({
                    cart: state.cart.map((item) => 
                        item.sku === sku 
                            ? {...item, quantity: Math.min(validQuantity, item.stock)}
                            : item
                    )
                }))
            },
            getTotalItems: () => {
                return get().cart.reduce((sum, item) => sum + item.quantity, 0)
            },
            getTotalPrice: () => {
                return get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
            }
        }),
        {
            name: 'shopping_cart',
            storage: createJSONStorage(() => localStorage)
        }
    )
)