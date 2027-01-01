"use client"

import { useEffect, useState } from "react"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import Button from "@/custom_components/Button"
import ErrorAlert from "@/custom_components/ErrorAlert"
import SkeletonCard from "@/custom_components/SkeletonCard"
import axios from "axios"
import Link from "next/link"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")
    const [keyword, setKeyword] = useState<string>("")
    const [message, setMessage] = useState<string>("")
    const [deleteError, setDeleteError] = useState<string>("")

    async function loadData(searchText: string) {

        setLoading(true)
        setError("")

        try {
            let url = "http://localhost:4000/products"

            if (searchText.trim() != "") {
                url = url + "/search?keyword=" + encodeURIComponent(searchText.trim())
            }

            const response = await axios.get<{ data: Product[] }>(url)

            setProducts(response.data.data)
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setError(error.response?.data?.message ?? "Failed to load products")
            }
            else {
                setError("Something went wrong")
            }
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData("")
    }, [])

    function searchProducts() {
        setMessage("")
        setDeleteError("")
        loadData(keyword)
    }

    async function deleteProduct(id: number) {

        const confirmation = window.confirm(
            "Are you sure you want to delete this product?"
        )

        if (confirmation == false) {
            return
        }

        setMessage("")
        setDeleteError("")

        try {
            const response = await axios.delete(
                "http://localhost:4000/products/" + id
            )

            setProducts(previousProducts =>
                previousProducts.filter(p => p.id !== id)
            )

            setMessage(response.data.message)
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setDeleteError(error.response?.data?.message ?? "Failed to delete product")
            }
            else {
                setDeleteError("Something went wrong")
            }
        }
    }

    return (
        <>
            <div className="flex flex-wrap items-center gap-3 p-3">

                <Link href={"/products/new"}
                      className="text-brand dark:text-blue-300 font-bold hover:text-brand-dark dark:hover:text-blue-200">
                    Add Product
                </Link>

                <label htmlFor="search"
                       className="font-bold text-black dark:text-white">
                    Search Product
                </label>

                <input
                    className="border border-gray-400 dark:border-gray-500 rounded px-2 w-full sm:w-64 bg-white dark:bg-gray-800 text-black dark:text-white dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand dark:focus:ring-blue-400"
                    type="text"
                    id="search"
                    placeholder="Search Products"
                    value={keyword}
                    onChange={(e) => {
                        setKeyword(e.target.value)
                    }}
                />

                <Button name="Search" variant="primary"
                        onClick={searchProducts}
                        disabled={loading}></Button>

            </div>

            <p className="text-green-700 dark:text-green-400">
                {message}
            </p>

            <ErrorAlert message={deleteError}></ErrorAlert>

            {
                (loading == true) ? (
                    <SkeletonCard></SkeletonCard>
                ) : (error != "") ? (
                    <ErrorAlert message={error}></ErrorAlert>
                ) : (products.length == 0) ? (
                    <p>No products yet</p>
                ) : (
                    <div className="productGrid">
                        {
                            products.map((p) => (
                                <ProductCard
                                    key={p.id}
                                    product={p}
                                    deleteProduct={deleteProduct}
                                ></ProductCard>
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}