import { DummyProduct } from "@/src/types";
import { ProductResponse } from "@/src/types";
const BASE_URL= "https://dummyjson.com"
export async function getProducts(search?: string, category =  'all', limit= 10 , skip = 0): Promise<ProductResponse> {
    try{

        let endpoint = ""
        if(search && search.trim()){
            endpoint = endpoint = `${BASE_URL}/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
        }else if (category && category !== "all") {
            endpoint = `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
        } else {
            endpoint = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
        }
        
        const res = await fetch(endpoint, {cache: 'no-store'})

        if(!res.ok) {
            throw new Error((`Lỗi kết nối API: ${res.status}`))
        };
        const data: ProductResponse = await res.json();
        return data
    }catch (error){
        console.log("Lỗi getProduct API: SERVER", error);
        return {
            products: [],
            total: 0,
            limit: 0,
            skip: 0,
        };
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

export async function getCategories(): Promise<string[]>{
    try{
        const res = await fetch(`${BASE_URL}/products/category-list`, {
            cache: "force-cache"
        })
        if(!res.ok){
            throw new Error("Lỗi danh mục")
        }
        const categories: string[] = await res.json()
        return categories
    }catch(error){
        console.error("Lỗi khi tải danh mục:", error)
        return []
    }

}

export async function getQuickSuggestion(keyword: string): Promise<DummyProduct[]>{
    if(!keyword.trim()) return []
    try{
        const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(keyword)}&limit=5`)
        if(!res.ok) return []
        const data = await res.json()
        return data.products || []
    } catch(error){
        return []
    }
}