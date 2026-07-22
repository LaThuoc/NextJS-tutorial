import { getProductDetail } from "@/src/features/products/services/productApi";
import ProductInteractive from "@/src/features/products/components/ProductInteractive";
import { notFound } from "next/navigation";
import Link from "next/link";

interface PageProps{
    params: Promise<{id: string}>
}

export default async function ProductDetailPage({params}: PageProps){
    const {id} = await params

    const product = await getProductDetail(id)
    if(!product){
        notFound()
    }

    return (
    <main style={{ padding: '40px 20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ marginBottom: '20px' }}>
            <Link href="/" style={{ textDecoration: 'none', color: '#0066cc', fontWeight: 'bold' }}>← Quay lại trang chủ</Link>
        </div>
        
        <div style={{ width: '100%', height: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f6f6f6', borderRadius: '12px', overflow: 'hidden' }}>
            <img src={product.images[0]} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
        
        <h1 style={{ fontSize: '2rem', margin: '20px 0 10px 0', color: '#111' }}>{product.title}</h1>
        <p style={{ color: '#e44d26', fontSize: '1.6rem', fontWeight: 'bold', margin: '0 0 15px 0' }}>Giá bán: ${product.price}</p>
        <p style={{ color: '#555', lineHeight: '1.6', fontSize: '1rem' }}>{product.description}</p>

        <ProductInteractive productId={product.id} productTitle={product.title} />
    </main>
  );
}