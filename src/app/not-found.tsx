import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      textAlign: 'center',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{ fontSize: '6rem', margin: '0', color: '#ff4d4f' }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Không tìm thấy sản phẩm!</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ bỏ khỏi hệ thống.
      </p>
      
      <Link 
        href="/" 
        style={{
          padding: '12px 24px',
          backgroundColor: '#000',
          color: '#fff',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}
      >
        ← Quay lại trang chủ
      </Link>
    </div>
  );
}