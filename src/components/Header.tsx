"use client"
import {  useSyncExternalStore } from "react";
import Link from "next/link";
// import { useCart } from "../context/CartContext"; => CONTEXT API
import { useCartStore } from "../stores/useCartStore";
import { ShoppingBag } from "lucide-react";

const emptySubscribe = () => () => {}
function useIsClient () {
    return useSyncExternalStore (
        emptySubscribe,
        () => true,
        () => false
    )
}

export default function Header(){
    // const {totalItems, isLoaded} = useCart() => CONTEXTAPI

    const  totalItems = useCartStore((state) => state.getTotalItems())
    const isClient = useIsClient()
   
    return (
        <header style={{ 
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: "16px 32px",
            backgroundColor: '#fff',
            borderBottom: '1px solid #eee',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <Link href="/" style={{textDecoration: 'none', fontSize: '1.25rem', fontWeight: 'bold', color: '#000',}}>
                SHOES STORE
            </Link>
            <Link href="/cart" style={{
                position: 'relative',
                textDecoration: 'none',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#1e293b',
                transition: "transition 0.2s ease, background-color 0.2s ease"}}>
                <ShoppingBag size={18} color="#ffffff"/>  
                {isClient && totalItems > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-15px',
                        backgroundColor: '#2563eb',
                        color: '#ffffff',
                        fontSize: '0.7rem',
                        fontWeight: '700',
                        minWidth: '18px',
                        height: '18px',
                        borderRadius: '99px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent:" center",
                        padding: '0 4px',
                        border: '2px solid #ffffff',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.15)',

                    }}>{totalItems > 99 ? '99+' : totalItems} </span>
                )}          
            </Link>
        </header>
    )
}
