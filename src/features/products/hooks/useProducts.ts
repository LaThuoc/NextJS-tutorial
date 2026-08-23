import { QueryClient, useQuery } from "@tanstack/react-query";
import { getCategories, getProducts, getQuickSuggestion } from "../services/productApi";
import { filterProducts } from "../utils/productFilter";

export const ITEM_PER_PAGE = 10

export const productKeys = {
    all: ['product'] as const,
    list: (search: string,category: string, page: number) => [...productKeys.all, 'list', search,category, page] as const,
    categories: () => [...productKeys.all, "categories"] as const,
    suggestion: (keyword: string) => [...productKeys.all, 'suggestions', keyword] as const 
}

// export function useProducts(search: string, category: string, price: string){
//     return useQuery({
//         queryKey: productKeys.list(search),
//         queryFn: () => getProducts(search),
//         select: (rawProducts) => filterProducts(rawProducts, category, price)
//     })
// }
export function useCategories(){
    return useQuery({
        queryKey: productKeys.categories(),
        queryFn: getCategories,
        staleTime: 1000 * 60 * 60,
    })
}
export function useQuicKSuggestions(keyword: string){
    return useQuery({
        queryKey: productKeys.suggestion(keyword),
        queryFn: () => getQuickSuggestion(keyword),
        enabled: !!keyword.trim(),
        staleTime: 1000 * 10
    })
}

export async function prefetchHomePageData(queryClient: QueryClient , search: string,category: string, page: number){
    const skip = (page - 1) * ITEM_PER_PAGE;
    const [rawProducts] = await Promise.all([
        queryClient.fetchQuery({
            queryKey: productKeys.list(search, category, page),
            queryFn: () => getProducts(search,category, ITEM_PER_PAGE, skip)
        }),
        queryClient.prefetchQuery({
            queryKey: productKeys.categories(),
            queryFn: getCategories
        })
    ])
    return {rawProducts}
}