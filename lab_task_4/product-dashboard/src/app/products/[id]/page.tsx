import Link from "next/link"
import axios from "axios"
import { Product } from "@/types/product"
import PriceStockForm from "@/custom_components/PriceStockForm"
import ToggleActive from "@/custom_components/ToggleActive"
import ErrorAlert from "@/custom_components/ErrorAlert"

export default async function ProductDetails({ params }: {
    params: Promise<
        {
            id: string
        }>
}) {
    const { id } = await params

    try {
        const response = await axios.get<{ data: Product }>(
            "http://localhost:4000/products/" + id
        )

        const product = response.data.data

        return (
            <>
                <h1>Product Details</h1>

                <p>ID: {product.id}</p>
                <p>Name: {product.name}</p>
                <p>Description: {product.description ?? "No description"}</p>
                <p>Price: {product.price}</p>
                <p>Stock: {product.stock}</p>
                <p>Category: {product.category}</p>

                <ToggleActive product={product}></ToggleActive>

                <p>Created At: {product.createdAt}</p>
                <p>Updated At: {product.updatedAt}</p>

                <PriceStockForm product={product}></PriceStockForm>

                <Link href={"/products/" + product.id + "/edit"}>Edit</Link>

                <br></br>

                <Link href={"/products"}>Back to products</Link>
            </>
        )
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            return (
                <ErrorAlert message={error.response?.data?.message ?? "Failed to load product"}></ErrorAlert>
            )
        }

        return <ErrorAlert message="Something went wrong"></ErrorAlert>
    }
}