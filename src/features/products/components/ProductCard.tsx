import Link from 'next/link';
import { DummyProduct } from '@/src/types';

export default function ProductCard({ product }: { product: DummyProduct }) {
  return (
    <div style={{ 
      border: '1px solid #eaeaea', 
      borderRadius: '12px', 
      padding: '16px', 
      backgroundColor: '#fff', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'space-between',
      boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
      boxSizing: 'border-box'
    }}>
      <div style={{ width: '100%', height: '160px', backgroundColor: '#f9f9f9', borderRadius: '8px', overflow: 'hidden', padding: '10px', boxSizing: 'border-box' }}>
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
        />
      </div>

      <h3 style={{ 
        fontSize: '0.95rem', 
        margin: '12px 0 8px 0', 
        lineHeight: '1.4',
        height: '2.8em',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        color: '#222'
      }}>
        {product.title}
      </h3>

      {/* Giá tiền và Nút Mua */}
      <div style={{ marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid #f5f5f5', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ color: '#e44d26', fontWeight: 'bold', fontSize: '1.1rem' }}>${product.price}</span>
        <Link 
          href={`/products/${product.id}`} 
          style={{ 
            display: 'block', 
            textAlign: 'center', 
            padding: '8px 12px', 
            background: '#111', 
            color: '#fff', 
            textDecoration: 'none', 
            borderRadius: '6px', 
            fontSize: '0.85rem',
            fontWeight: '600'
          }}
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}