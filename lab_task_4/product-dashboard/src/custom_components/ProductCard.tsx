import type { Product } from "@/types/product"
import Link from "next/link"
import ToggleActive from "./ToggleActive"
import Button from "./Button"

interface ProductObj {
    product: Product,
    deleteProduct?: (id: number) => void
}

export default function ProductCard({ product, deleteProduct }: ProductObj) {

    return (
        <div className="border border-green-500 dark:border-gray-600 rounded-md p-4 bg-white dark:bg-gray-800 text-black dark:text-white shadow-sm has-[.inactive]:opacity-60">

            <p className="text-brand dark:text-blue-300 font-bold text-lg">
                Name: {product.name}
            </p>

            <p>
                Category: <Link href={"/products/category/" + encodeURIComponent(product.category)}
                                className="text-brand dark:text-blue-300 hover:underline">
                {product.category}
            </Link>
            </p>

            <p>Price: {product.price}</p>

            <p>
                Stock: {product.stock}

                {
                    (product.stock < 10) ? (
                        <span className="bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200 text-sm px-2  rounded-full ml-2">
                            Low stock
                        </span>
                    ) : null
                }
            </p>

            <p>Description: {product.description ?? "No description"}</p>

            <ToggleActive key={product.id} product={product}></ToggleActive>

            <Link href={"/products/" + product.id}
                  className="text-brand dark:text-blue-300 hover:text-brand-dark dark:hover:text-blue-200 hover:underline">
                View details
            </Link>

            <br></br>

            {
                deleteProduct ? (
                    <Button name="Delete" variant="danger"
                            onClick={() => deleteProduct(product.id)}></Button>
                ) : null
            }

        </div>
    )
}