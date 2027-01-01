import axios from "axios"
import Link from "next/link"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import ErrorAlert from "@/custom_components/ErrorAlert"

export default async function CategoryProducts({ params }: {
    params: Promise<
        {
            category: string
        }>
}) {
    const { category } = await params

    try {
        const categoryName = decodeURIComponent(category)

        const response = await axios.get<{ data: Product[] }>(
            "http://localhost:4000/products/category/" + encodeURIComponent(categoryName)
        )

        const products = response.data.data

        return (
            <>
                <h1>Category: {categoryName}</h1>

                {
                    (products.length == 0) ? (
                        <p>No products found</p>
                    ) : (
                        <div className="productGrid">
                            {
                                products.map((p) => (
                                    <ProductCard key={p.id} product={p}></ProductCard>
                                ))
                            }
                        </div>
                    )
                }

                <Link href={"/products"}>Back to products</Link>
            </>
        )
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            return (
                <ErrorAlert message={error.response?.data?.message ?? "Failed to load category products"}></ErrorAlert>
            )
        }

        return <ErrorAlert message="Something went wrong"></ErrorAlert>
    }
}