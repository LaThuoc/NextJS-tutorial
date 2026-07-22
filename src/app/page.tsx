import { getProducts } from "@/src/features/products/services/productApi";
import ProductCard from "@/src/features/products/components/ProductCard";

export default async function HomePage(){
    const products = await getProducts()
    return (
        <main style={{padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif'}}>
            <h1 style={{textAlign: 'center', marginBottom: '30px',}}> CỬA HÀNG GIÀY GIẢ LẬP 2026</h1>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px'}}>
                {products.map((product) => (
                    <ProductCard key={product.id} product = {product} />
                ))}
            </div>

        </main>
    )
}