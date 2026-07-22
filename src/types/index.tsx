export interface DummyProduct {
    id: number;
    title: string;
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