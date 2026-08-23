"use client"
interface ModalProps{
    isOpen: boolean;
    title: string;
    message: string;
    type?: "success" | "info" | "warning"
    onClose: () => void
}

export default function Modal({isOpen, title, message, type = "success", onClose}: ModalProps){
    if(!isOpen) return null;
    const iconMap = {
        success: "🎉",
        info: "ℹ️",
        warning: "⚠️",
    };
    
    return  (
        <div onClick = {onClose} 
            style= {{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000,
                animation: "fadeIn 0.2s ease-in-out",
            }}>
                <div onClick = { (e) => e.stopPropagation()}
                    style={{
                        backgroundColor: "#fff",
                        padding: '24px 32px',
                        borderRadius: '12px',
                        maxWidth: '400px',
                        width: '90%',
                        textAlign: 'center',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                    }}>
                        <div style={{fontSize: '2.5rem', marginBottom:"12px"}}> {iconMap[type]}</div>
                        <h3 style={{margin: '0 0 8px 0', fontSize: '1.25rem', color: '#111' }}>{title}</h3>
                        <p style={{margin: '0 0 20px 0', color: '#666', fontSize: '0.95rem', lineHeight: '1.5'}}>{message}</p>
                        <button onClick={onClose}
                                style ={{
                                    width: '100%',
                                    padding: '10px',
                                    backgroundColor: '#0066cc',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '6px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer', 
                                    fontSize: '0.95rem'
                                }}>
                                    Xác nhận
                        </button>
                </div>
        </div>
    )
}