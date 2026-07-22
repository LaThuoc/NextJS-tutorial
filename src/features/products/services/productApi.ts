import { DummyProduct } from "@/src/types";

export async function getProducts(): Promise<DummyProduct[]> {
    try{
        const res = await fetch('https://dummyjson.com/products', {
            next: {revalidate: 3600}
        })
        if(!res.ok) return [];
        const data = await res.json();
        return data.products
    }catch (error){
        console.log("Lỗi getProduct API: SERVER");
        return [];
    }

}

export async function getProductDetail(id: string): Promise<DummyProduct | null>{
    try{
        const productId = isNaN(Number(id)) ? "1" : id
        const res = await fetch(`https://dummyjson.com/products/${productId}`, {
            next: {revalidate: 60}
        })
        if(!res.ok) return null
        return await res.json()
    } catch (error){
        console.error("Lỗi getProductDetail API:", error)
        return null
    }
}