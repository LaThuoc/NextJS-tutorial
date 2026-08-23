import {useState} from 'react'
import { ProductVariant } from '@/src/types'
// import { useCart } from '@/src/context/CartContext'; => context API
import { useCartStore } from '@/src/stores/useCartStore';
interface UseProductProps {
    productId: number;
    productTitle: string;
    productPrice?: number
}

export function useProductInteractive({productId, productTitle, productPrice = 120}: UseProductProps){
    // const { addToCart} = useCart() => CONTEXT API

    const addToCart = useCartStore((state) => state.addToCart)

    const colors = ['Đen', 'Trắng', 'Đỏ']
    const allSizes = [39, 40, 41,42,43];

    const variants: ProductVariant[] = colors.flatMap((color, cIdex) => allSizes.map((size, sIdex) => ({
        sku: `SKU-${productId}-${cIdex}${sIdex}`,
        color,
        size,
        stock: (color === 'Đen' && size === 42) ? 0 : (productId + cIdex + sIdex) % 5 === 0 ? 0 : 8
        }))
    )

    const [ selectColor, setSelectColor]  = useState<string>('')
    const [ selectSize, setSelectSize] = useState<number | null>(null)
    const [ quantity, setQuantity] = useState<number>(1)


    const isSizeAvailable = (size: number) : boolean =>{
        if(!selectColor) return false;
        const variant = variants.find((v) => v.color === selectColor && v.size === size)
        return !!variant && variant.stock > 0
    }
    const currentVariant = variants.find((v) => v.color === selectColor && v.size === selectSize);

    return {
        availableColors: colors,
        allSizes,
        selectColor,
        selectSize,
        quantity,
        currentVariant,
        isSizeAvailable,
        setSelectColor:(color: string) => {
            setSelectColor(color);
            setSelectSize(null)
            setQuantity(1)
        },
        setSelectSize: (size: number) => {
            if(isSizeAvailable(size)){
                setSelectSize(size);
                setQuantity(1)
            }
        },
        incrementQuantity: () => currentVariant && setQuantity((prev) => Math.min(currentVariant.stock, prev + 1)),
        decrementQuantity: () => setQuantity((prev) => Math.max(1, prev - 1)),
        handleAddToCart: () => {
            if(!selectColor || !selectSize || !currentVariant) return {success: false}
            addToCart({
                sku: currentVariant.sku,
                name: productTitle,
                color: selectColor,
                size: selectSize,
                price: productPrice,
                quantity,
                stock: currentVariant.stock,
             });
            return {success: true} 
        }
    }
}   
