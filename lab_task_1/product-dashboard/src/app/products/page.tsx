import ProductCard from "@/custom_components/ProductCard"
import { products } from "@/data/products"

export default function Products() {
    return (
        <div className="productGrid">
            {
                products.map((p, index) => (
                    <ProductCard key={index} product={p}></ProductCard>
                ))
            }
        </div>
    )
}