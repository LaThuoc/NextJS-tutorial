// Nhiệm vụ: Trì hoãn việc cập nhật từ khóa tìm kiếm (mặc định 300ms) 
// để không làm reload URL/gọi API liên tục khi người dùng đang gõ phím.

import { useEffect, useState } from "react";
export function useDebounce<T>(value: T, delay: number = 300): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)
        return () => {
            clearTimeout(timer)
        }
    }, [value, delay])
    return debouncedValue
}