import type { Product } from "@/types/product"
import styles from "./ProductCard.module.css"
import Link from "next/link"
import ToggleActive from "./ToggleActive"

interface ProductObj {
    product: Product,
    deleteProduct?: (id: number) => void
}

export default function ProductCard({ product, deleteProduct }: ProductObj) {
    return (
        <div className={styles.myCard}>
            <p>Name: {product.name}</p>

            <p>
                Category: <Link href={"/products/category/" + encodeURIComponent(product.category)}>
                {product.category}
            </Link>
            </p>

            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Description: {product.description ?? "No description"}</p>

            <ToggleActive key={product.id} product={product}></ToggleActive>

            <Link href={"/products/" + product.id}>View details</Link>

            <br></br>

            {
                deleteProduct ? (
                    <button onClick={() => deleteProduct(product.id)}>
                        Delete
                    </button>
                ) : null
            }
        </div>
    )
}