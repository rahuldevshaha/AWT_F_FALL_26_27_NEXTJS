import axios from "axios"
import { Product } from "@/types/product"
import ErrorAlert from "@/custom_components/ErrorAlert"

export default async function Home() {

    try {
        const response = await axios.get<{ data: Product[] }>(
            "http://localhost:4000/products"
        )

        const products = response.data.data

        const totalProducts = products.length

        const activeProducts = products.filter(p => p.isActive).length

        const totalStock = products.reduce((sum, p) => {
            return sum + p.stock
        }, 0)

        return (
            <div className="p-3 sm:p-4 md:p-5 lg:p-6 text-black dark:text-white">

                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-brand dark:text-blue-300">
                    Product Inventory Dashboard
                </h1>

                <p className="text-sm sm:text-base md:text-lg mt-2">
                    Manage your products and stock easily.
                </p>

                <div className="mt-4 text-sm sm:text-base md:text-lg">

                    <p className="mb-2">
                        Total Products: {totalProducts}
                    </p>

                    <p className="mb-2">
                        Active Products: {activeProducts}
                    </p>

                    <p className="mb-2">
                        Total Stock: {totalStock}
                    </p>

                </div>

            </div>
        )
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            return (
                <ErrorAlert message={error.response?.data?.message ?? "Failed to load dashboard data"}></ErrorAlert>
            )
        }

        return <ErrorAlert message="Something went wrong"></ErrorAlert>
    }
}