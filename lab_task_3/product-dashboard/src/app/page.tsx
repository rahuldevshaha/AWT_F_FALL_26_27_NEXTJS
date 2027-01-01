import axios from "axios"
import { Product } from "@/types/product"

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
            <>
                <h1 className="text-3xl font-bold text-blue-600">
                    Product Inventory Dashboard
                </h1>

                <p>Manage your products and stock easily.</p>

                <p>Total Products: {totalProducts}</p>
                <p>Active Products: {activeProducts}</p>
                <p>Total Stock: {totalStock}</p>
            </>
        )
    }
    catch {
        return (
            <p>Failed to load dashboard data</p>
        )
    }
}