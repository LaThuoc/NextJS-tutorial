"use client"
import { useProductInteractive } from "../hooks/useProductInteractive"
import Modal from "@/src/components/Modal";
import { useState } from "react";
interface InteraciveProps {
    productId: number;
    productTitle: string
}


function ProductInteractive({productId, productTitle}: InteraciveProps) {
    const {
        availableColors,
        allSizes,
        selectColor,
        selectSize,
        quantity,
        currentVariant,
        isSizeAvailable,
        setSelectColor,
        setSelectSize,
        incrementQuantity,
        decrementQuantity,
        handleAddToCart,
    } = useProductInteractive({productId, productTitle})

    const [modalConfig, setModalConfig] = useState<{
      isOpen: boolean;
      title: string;
      message: string;
      type:"success" | 'warning',
    }>({
      isOpen: false,
      title: "",
      message: "",
      type: 'success'
    })
    const onAddToCartClick = () => {
      if(!selectColor){
        setModalConfig({
          isOpen: true,
          title: "Chưa chọn màu sắc",
          message: "Vui lòng chọn màu sắc sản phẩm trước khi thêm vào giỏ hàng",
          type: 'warning',
        })
        return
      }
      if(!selectSize){
        setModalConfig({
          isOpen: true,
          title: 'Chưa chọn size',
          message: "Vui lòng chọn kích thước giày phù hợp",
          type: 'warning',
        })
        return
      }

      const res = handleAddToCart();
      if(res.success){
        setModalConfig({
          isOpen: true,
          title: 'Thành Công',
          message: `Đã thêm ${quantity} x ${productTitle} (${selectColor}, Size ${selectSize}) vào giỏ hàng.`,
          type: 'success'
        })
      }
    }
    

    // const onSubmit = () => {
    //     const result = handleAddToCart()
    //     if(!result.success){
    //         alert('Vui lòng chọn đầy đủ màu sắc và kích cỡ')
    //         return;
    //     }
    //     alert("Đã đóng gói payload gửi lên API giỏ hàng")
    // }
  return (
    <div style={{padding: '20px', border: '1px solid #eee', borderRadius: '8px', marginTop: '20px', backgroundColor: '#fafafa'}}>
        <div style={{marginBottom: '20px'}}>
            <strong style={{fontSize: '0.95rem', color: '#333'}}>Màu sắc:</strong>
            <div style={{display: 'flex',  gap: '10px', marginTop: '8px'}}>
                {availableColors.map(color =>(
                    <button key={color}
                            onClick={() => setSelectColor(color)}
                            style={{
                                padding: '8px 16px', 
                                background: selectColor === color ? '#000' : '#fff', 
                                color: selectColor === color ? '#fff': '#000', 
                                border: selectColor === color ? '1px solid #000' : '1px solid #ccc',  
                                borderRadius: '6px', 
                                cursor: 'pointer',
                                fontWeight: '500',
                                transition: 'all 0.2s'}}>
                                    {color}
                    </button>
                ))}
            </div>
        </div>
        <div style={{marginBottom: '15px'}}>
            <strong style={{fontSize: '0.95rem', color: '#333'}}> Kích thước:</strong>
            <div style={{display: 'flex', gap: '10px', marginTop: '8px', flexWrap: "wrap"}}>
                {allSizes.map(size => {
                    const hasStock = isSizeAvailable(size);
                    const isSelected = selectSize === size;
                    const isDisabled = !selectColor || !hasStock
                    return (
                            <button key={size}
                                    onClick={()=> setSelectSize(size)}
                                    disabled={isDisabled}
                                    title={!selectColor ? 'Vui lòng chon màu trước' : (!hasStock ? 'Size này đã hết hàng': '')}
                                    style={{
                                        padding: '8px 16px', 
                                        minWidth: '48px',
                                        background: isSelected ? '#0066cc' : (hasStock ? '#fff' : '#f0f0f0'),
                                        color: isSelected ? '#fff' :  (hasStock ? '#000' : '#aaa'),
                                        border: isSelected ? '1px solid #0066cc' : '1px solid #ddd',
                                        borderRadius: '6px', 
                                        opacity: isDisabled ? 0.45 : 1,
                                        cursor: isDisabled ? 'not-allowed' : 'pointer',
                                        textDecoration: !hasStock && selectColor ? 'line-through' : 'none',
                                        fontWeight: isSelected ? 'bold' : 'normal',
                                        position: 'relative',
                                        transition: 'all 0.2s'}}> 
                                        {size}
                            </button>
                    )
                })}
                
               
            </div>
            {!selectColor && (
                    <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '6px',  }}>
                        💡 Vui lòng chọn màu sắc để xem trạng thái size còn hàng.
                    </p>
            )}
        </div>
        {currentVariant && (
        <div style={{ marginBottom: '15px', color: '#444', fontSize: '0.85rem', backgroundColor: '#eef6ff', padding: '8px 12px', borderRadius: '6px' }}>
          ✅ Mã SKU: <strong>{currentVariant.sku}</strong> | Còn lại: <strong style={{ color: '#d9534f' }}>{currentVariant.stock}</strong> sản phẩm trong kho.
        </div>
      )}

      {/* 📈 SỐ LƯỢNG MUA */}
      <div style={{ marginBottom: '20px' }}>
        <strong style={{ fontSize: '0.95rem', color: '#333' }}>Số lượng:</strong>
        <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center' }}>
          <button 
            onClick={decrementQuantity} 
            disabled={!selectSize} 
            style={{ padding: '6px 12px', cursor: !selectSize ? 'not-allowed' : 'pointer', opacity: !selectSize ? 0.5 : 1 }}
          >
            -
          </button>
          <span style={{ margin: '0 20px', fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{quantity}</span>
          <button 
            onClick={incrementQuantity} 
            disabled={!selectSize} 
            style={{ padding: '6px 12px', cursor: !selectSize ? 'not-allowed' : 'pointer', opacity: !selectSize ? 0.5 : 1 }}
          >
            +
          </button>
        </div>
      </div>

      {/* 🛒 NÚT MUA */}
      <button 
        onClick={onAddToCartClick} 
        style={{ 
          width: '100%', 
          padding: '12px', 
          background: '#28a745', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: !selectSize ? 'not-allowed' : 'pointer', 
          fontWeight: 'bold',
          fontSize: '1rem',
          transition: 'background 0.2s'
        }}
      >
        🛒 Thêm Vào Giỏ Hàng
      </button>
      <Modal 
        isOpen= {modalConfig.isOpen}
        title = {modalConfig.title}
        message={modalConfig.message}
        type= {modalConfig.type}
        onClose = {() => setModalConfig((prev) => ({...prev, isOpen: false}))}
      />

        
      
    </div>
  )
}

export default ProductInteractive
