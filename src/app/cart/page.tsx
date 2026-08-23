
"use client"
// import { useCart } from "@/src/context/CartContext" => CONTEXT API
import Link from "next/link"
import { useCartStore } from "@/src/stores/useCartStore";
import { useSyncExternalStore } from "react";

const emptySubcribe = () => () => {};
function useIsClient(){
    return useSyncExternalStore (
        emptySubcribe, 
        () => true, 
        () =>  false
    )
}

export default function CartPage() {
 // const {cart, removeFromCart, updateQuantity, totalPrice, isLoaded} = useCart() => CONTEXT API
    const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCartStore();
    const totalPrice = getTotalPrice();
    const isClient = useIsClient()

    if(!isClient){
        return <div style={{padding: '40px', textAlign: 'center', }}>Đang tải giỏ hàng</div>
    }

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px", textAlign: "center" }}>
        <h2>🛒 Giỏ hàng của bạn đang trống</h2>
        <Link href="/" style={{
          display: "inline-block",
          marginTop: "16px",
          padding: "10px 20px",
          backgroundColor: "#000",
          color: "#fff",
          borderRadius: "6px",
          textDecoration: "none"
        }}>
          Quay lại mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ marginBottom: "24px", fontSize: "1.75rem" }}>Giỏ Hàng Của Bạn</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "32px" }}>
        <div>
          {cart.map((item) => (
            <div key={item.sku} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px",
              border: "1px solid #eee",
              borderRadius: "8px",
              marginBottom: "12px",
              backgroundColor: "#fff"
            }}>
              <div>
                <h3 style={{ margin: "0 0 6px 0", fontSize: "1rem" }}>{item.name}</h3>
                <p style={{ margin: 0, color: "#666", fontSize: "0.85rem" }}>
                  Màu: <strong>{item.color}</strong> | Size: <strong>{item.size}</strong>
                </p>
                <p style={{ margin: "4px 0 0 0", fontWeight: "bold", color: "#0066cc" }}>
                  ${item.price}
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", border: "1px solid #ccc", borderRadius: "4px" }}>
                  <button 
                    onClick={() => updateQuantity(item.sku, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    style={{ 
                      padding: "4px 10px", 
                      border: "none", 
                      background: "none", 
                      cursor: item.quantity <= 1 ? "not-allowed" : "pointer",
                      opacity: item.quantity <= 1 ? 0.3 : 1 
                    }}
                  >
                    -
                  </button>
                  <span style={{ padding: "0 8px", fontWeight: "bold" }}>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.sku, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                    style={{ 
                      padding: "4px 10px", 
                      border: "none", 
                      background: "none", 
                      cursor: item.quantity >= item.stock ? "not-allowed" : "pointer",
                      opacity: item.quantity >= item.stock ? 0.3 : 1 
                    }}
                  >
                    +
                  </button>
                </div>

                <button 
                  onClick={() => removeFromCart(item.sku)}
                  style={{ border: "none", background: "none", color: "#d9534f", cursor: "pointer", fontSize: "0.85rem", textDecoration: "underline" }}
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: "20px", border: "1px solid #eee", borderRadius: "8px", backgroundColor: "#fafafa", height: "fit-content" }}>
          <h3 style={{ margin: "0 0 16px 0" }}>Tóm tắt đơn hàng</h3>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
            <strong>Tổng cộng:</strong>
            <strong style={{ color: "#0066cc", fontSize: "1.2rem" }}>${totalPrice}</strong>
          </div>
          <button 
            onClick={() => alert("🎉 Thanh toán thành công!")}
            style={{ width: "100%", padding: "12px", backgroundColor: "#28a745", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}
          >
            Thanh Toán Ngay
          </button>
        </div>
      </div>
    </div>
  );
}