export interface DummyProduct {
    id: number;
    title: string;
    category: string;
    description: string;
    price: number;
    images: string[];
    thumbnail: string;
}

export interface ProductVariant {
    sku: string;
    color: string;
    size: number;
    stock: number;
}
export interface ProductResponse {
    products: DummyProduct[];
    total: number;
    limit: number;
    skip: number;
}