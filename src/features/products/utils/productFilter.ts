import { DummyProduct } from "@/src/types";

export function filterProducts(products: DummyProduct[] = [], category: string = 'all', price: string='all' ): DummyProduct[]{
    if(!Array.isArray(products)){
        return []
    }
    let filtered = [...products]
    if(category && category !== 'all'){
        filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLocaleLowerCase())
    }
    if(price !== 'all'){
        filtered = filtered.filter((p) => {
            if(price === "under-20") return p.price < 20;
            if(price === "20-100") return p.price >= 20 && p.price <= 100
            if(price === 'over-100') return p.price > 100
            return true
        })
    }
    return filtered
}