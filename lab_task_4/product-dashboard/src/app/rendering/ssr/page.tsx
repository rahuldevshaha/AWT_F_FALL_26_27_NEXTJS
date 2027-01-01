import axios from "axios"
import { Product } from "@/types/product"
import RenderInfo from "@/custom_components/RenderInfo"
import ErrorAlert from "@/custom_components/ErrorAlert"

export const dynamic = "force-dynamic"

export default async function SSR() {

    try {
        const response = await axios.get<{ data: Product[] }>(
            "http://localhost:4000/products"
        )

        const products: Product[] = response.data.data

        return (
            <>
                <h1 className="text-2xl font-bold">
                    Server-Side Rendering
                </h1>

                <RenderInfo label="Server Render Time"></RenderInfo>

                {
                    products.map((p) => (
                        <div key={p.id}>
                            <p>{p.name}</p>
                        </div>
                    ))
                }
            </>
        )
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            return (
                <ErrorAlert message={error.response?.data?.message ?? "Failed to load products"}></ErrorAlert>
            )
        }

        return (
            <ErrorAlert message="Something went wrong"></ErrorAlert>
        )
    }
}