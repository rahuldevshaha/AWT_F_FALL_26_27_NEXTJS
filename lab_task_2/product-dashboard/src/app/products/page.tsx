"use client"

import { useEffect, useState } from "react"
import { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import axios from "axios"
import Link from "next/link";

export default function Products() {

    let [products, setProducts] = useState<Product[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [error, setError] = useState<string>("")
    let [keyword, setKeyword] = useState<string>("")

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
        catch {
            setError("Failed to load products")
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData("")
    }, [])

    function searchProducts() {
        loadData(keyword)
    }

    return (
        <>
            <Link href={"/products/new"} className="addProductBtn">Add Product</Link>

            <input type="text" placeholder="Search Products"
                   value={keyword}
                   onChange={(e) => {
                       setKeyword(e.target.value)
                   }}
            />

            <button onClick={searchProducts} disabled={loading}>
                Search
            </button>

            {
                (loading == true) ? (
                    <p>Loading...</p>
                ) : (error != "") ? (
                    <p>{error}</p>
                ) : (products.length == 0) ? (
                    <p>No products yet</p>
                ) : (
                    <div className="productGrid">
                        {
                            products.map((p, index) => (
                                <ProductCard key={index} product={p}></ProductCard>
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}