import { getCategories, getProducts } from "@/src/features/products/services/productApi";
import ProductCard from "@/src/features/products/components/ProductCard";
import ProductFilter from "../features/products/components/ProductFilter";
import { filterProducts } from "../features/products/utils/productFilter";
import { prefetchHomePageData , ITEM_PER_PAGE} from "../features/products/hooks/useProducts";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import Pagination from "../features/products/components/Pagination";
interface PageProps {
    searchParams: Promise<{
        search?: string,
        category?: string,
        price?: string,
        page: string,
    }>
}

export default async function HomePage(props: PageProps){
    const searchParams = await props.searchParams;
    const search = searchParams.search || "";
    const category = searchParams.category || "all";
    const price = searchParams.price || "all";
    const page = Number(searchParams.page) || 1

    const queryClient = new QueryClient();
    const {rawProducts} = await prefetchHomePageData(queryClient, search,category, page)

    const safeProduct = rawProducts?.products || [];
    const totalItems = rawProducts?.total || 0  ;
    const products = filterProducts(safeProduct, category, price)

    // const products = await getProducts()
    return (
    <main style={{ maxWidth: "1000px", margin: "32px auto", padding: "0 20px" }}>
      <h1 style={{ marginBottom: "20px", fontSize: "1.75rem" }}>
        🛍️ Danh Sách Sản Phẩm (DummyJSON API)
      </h1>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductFilter />

        {products.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#666", fontSize: "1.1rem" }}>
              ❌ Không tìm thấy sản phẩm nào phù hợp với bộ lọc.
            </div>
          ) : (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
                {/* 🟢 Render qua ProductCard siêu sạch */}
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <Pagination
              currentPage={page}
              totalItems={totalItems}
              itemsPerPage={ITEM_PER_PAGE}
            />
            </div>

        )}
        
      </HydrationBoundary>
    </main>
  );
}