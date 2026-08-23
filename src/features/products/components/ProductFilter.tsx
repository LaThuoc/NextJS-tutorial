// Nhiệm vụ: Quản lý giao diện Ô tìm kiếm, Dropdown Chọn Danh mục và Chọn Khoảng giá. 
// Tự động đồng bộ các giá trị này lên URL SearchParams.

"use client"
import { Search } from "lucide-react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState, useRef } from "react"
import { useDebounce } from "../hooks/useDebounce"
import { DummyProduct } from "@/src/types"
import { getQuickSuggestion } from "../services/productApi"
import { useCategories, useQuicKSuggestions } from "../hooks/useProducts"

export default function ProductFilter(){
    const searchParams = useSearchParams()
    const pathname = usePathname();
    const {replace} = useRouter()

    const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "")
    // const [suggestions, setSuggestions] = useState<DummyProduct[]>([])
    // const [isLoading, setIsLoading] = useState(false)
    const [showDropdown, setShowDropdown] = useState(false)
    const debouncedSearch = useDebounce(searchTerm, 300)
    const filterRef = useRef<HTMLDivElement>(null)

    // useEffect (() => {
    //     const params = new URLSearchParams(searchParams)
    //     if(denbouncedSearch){
    //         params.set("search", denbouncedSearch)
    //     } else {
    //         params.delete("search")
    //     }
    //     replace(`${pathname}?${params.toString()}`)
    // }, [denbouncedSearch])
    const {data: categories = []} = useCategories();
    const {data: suggestions = [], isLoading} = useQuicKSuggestions(debouncedSearch)
    // useEffect(() => {
    //     const fetchSuggestion = async () => {
    //         if(!debouncedSearch.trim()){
    //             setSuggestions([]);
    //             setShowDropdown(false);
    //             return;
    //         }
    //         setIsLoading(true)
    //         const results = await getQuickSuggestion(debouncedSearch)
    //         setSuggestions(results);
    //         setIsLoading(false)
    //         setShowDropdown(true);

    //     }
    //     fetchSuggestion();
    // }, [debouncedSearch])
    useEffect(() => {
        if(debouncedSearch.trim()){
            setShowDropdown(true)
        }else{
            setShowDropdown(false)
        }
    }, [debouncedSearch])

    useEffect(() => {
        const handleClickOuteside = (event: MouseEvent) => {
            if(filterRef.current && !filterRef.current?.contains(event.target as Node)){
                setShowDropdown(false)
            } 
        }
        document.addEventListener("mousedown", handleClickOuteside);
        return () => document.removeEventListener("mousedown", handleClickOuteside)
    },[])

    const executeFullSearch = (query: string) => {
        setShowDropdown(false);
        const params = new URLSearchParams(searchParams)
        if(query.trim()){
            params.set("search", query.trim())
        }else{
            params.delete('search')
        }
        replace(`${pathname}?${params.toString()}`)
    }

    // const handleSearch = () => {
    //     const params = new URLSearchParams(searchParams)
    //     if(searchTerm.trim()){
    //         params.set("search", searchTerm.trim())
    //     } else {
    //         params.delete("search")
    //     }
    //     replace(`${pathname}?${params.toString()}`)
    // } => search bằng button

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if(e.key === 'Enter'){
            executeFullSearch(searchTerm);
        }
    }
    
    

    // tất cả các bộ lọc dạng Lựa Chọn (Dropdown Select, Checkbox, Radio, v.v.) 
    // như: Lọc theo Danh mục (category), Lọc theo Giá, Lọc theo Thương hiệu...
    const handleFilterChange = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value && value !== "all"){
            params.set(key,value)
        } else {
            params.delete(key)
        }
        replace(`${pathname}?${params.toString()}`)
    }

    return (
        <div 
            ref={filterRef}
            style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                marginBottom: "28px",
                padding: '16px',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                border: '1px solid #eee',
                alignItems: 'center',
        }}> 
            <div style={{flex: '1 1 300px', position: 'relative'}}>
                <div style={{flex: '1 1 220px', display: 'flex', gap: '6px'}}>
                    <input type="text"
                        placeholder="Tìm theo tên sản phẩm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
                        onKeyDown={handleKeyDown}
                        style={{
                            width: '100%',
                            padding: '10px 14px',
                            border: '1px solid #ccc',
                            borderRadius: '6px',
                            fontSize: '0.95rem',
                            outline: 'none',
                            boxSizing: 'border-box',
                        }}
                    />
                    <button type="button"
                            onClick={() => executeFullSearch(searchTerm)}
                            title="Tìm kiếm"
                            style={{
                                padding: '10px 16px',
                                backgroundColor: '#111',
                                color: '#fff',
                                border: "none",
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'background-color 0.2s'
                            }}>
                                <Search size={18} />
                    </button>
                 </div>
                {showDropdown && (
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        marginTop: '6px',
                        backgroundColor: '#fff',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        zIndex: 100,
                        overflow: 'hidden'
                    }}>
                        {isLoading ? (
                            <div style={{padding: '12px', color:"#666", fontSize: '0.9rem'}}>
                                Đang tìm gợi ý
                            </div>
                        ) : suggestions.length === 0 ? (
                            <div style={{padding: '12px', color: '#888', fontSize:"0.9rem" }}>
                                Không tìm thấy gợi ý phù hợp
                            </div>
                        ) : (
                            <div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '10px 12px',
                                    cursor:'pointer',
                                    borderBottom: '1px solid #f0f0f0',
                                    transition: 'background 0.2s'}}
                                >
                                    Gợi ý sản phẩm
                                </div>
                                {suggestions.map((item) => (
                                    <div key={item.id}
                                        onClick={() => {
                                            setSearchTerm(item.title)
                                            executeFullSearch(item.title)
                                        }}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "12px",
                                            padding: "10px 12px",
                                            cursor: "pointer",
                                            borderBottom: "1px solid #f0f0f0",
                                            transition: "background 0.2s",
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fafafa")}
                                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor= "#fff")}
                                    >
                                        <img 
                                            src={item.thumbnail} 
                                            alt={item.title}
                                            style={{
                                                width: '36px',
                                                height: '36px',
                                                objectFit: 'cover',
                                                borderRadius: '4px',
                                                }}/>
                                        <div style={{flex: 1, overflow: 'hidden'}}>
                                                <div style={{
                                                    fontSize: '0.9rem',
                                                    fontWeight: 500,
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                }}>
                                                    {item.title}
                                                </div>
                                                <div style={{fontSize: '0.8rem', color: '#e53935'}}>
                                                    ${item.price}
                                                </div>
                                        </div>
                                    </div>
                                ))}
                                <div onClick={() => executeFullSearch(searchTerm)}
                                    style={{
                                        padding: '10px',
                                        textAlign: 'center',
                                        backgroundColor: '#f9f9f9',
                                        fontSize: "0.85rem",
                                        color: '#0066cc',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                    }}>
                                        Xem tất cả kết quả cho `${searchTerm}`→
                                </div>
                            </div>
                        )
                    }

                    </div>
                )}
            </div>
            
            <select defaultValue={searchParams.get("category") || 'all'}
                    onChange={(e) => handleFilterChange("category", e.target.value)}
                    style={{
                        padding: '10px',
                        borderRadius: '6px',
                        border: "1px solid #ccc",
                        fontSize: "0.95rem",
                        cursor: 'pointer'
                    }}>
                        <option value="all">Tất cả các danh mục</option>
                        {categories.map((cat) => (
                            <option value={cat} key={cat}>
                                {cat.replace("-", " ")}
                            </option>
                        ))}

            </select>
            <select defaultValue={searchParams.get("price") || 'all'}
                    onChange={(e) => handleFilterChange("price", e.target.value)}
                    style={{
                        padding: '10px',
                        borderRadius: '6px',
                        border: '1px solid #ccc',
                        fontSize: '0.95rem',
                        cursor: 'pointer'
                    }}>
                        <option value="all">Tất cả mức giá</option>
                        <option value="under-20">Dưới $20</option>
                        <option value="20-100">$20 - $100</option>
                        <option value="over-100">Trên $100</option>
            </select>
        </div>
    )
}