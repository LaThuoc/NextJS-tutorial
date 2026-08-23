import { ReactNode } from 'react';
import { CartProvider } from '../context/CartContext';
import Header from '../components/Header';

import Providers from './providers';
export const metadata = {
  title: 'Cửa Hàng Giày Giả Lập 2026',
  description: 'Dự án Next.js App Router + TypeScript',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#f9f9f9' }}>
        {/* <CartProvider> */}
        <Providers>
          <Header/>
          {children}
        </Providers>
         
        {/* </CartProvider> */}
      </body>
    </html>
  );
}