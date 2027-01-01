"use client"

import { useEffect, useState } from "react"
import { Product } from "@/types/product"
import ErrorAlert from "@/custom_components/ErrorAlert"
import axios from "axios"

export default function CSR() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")
    const [time, setTime] = useState<string>("")

    useEffect(() => {

        async function loadData() {

            try {
                const response = await axios.get<{ data: Product[] }>(
                    "http://localhost:4000/products"
                )

                setProducts(response.data.data)
                setTime(new Date().toLocaleTimeString())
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

        loadData()

    }, [])

    return (
        <>
            <h1 className="text-2xl font-bold">
                Client-Side Rendering
            </h1>

            <ErrorAlert message={error}></ErrorAlert>

            {
                (loading == true) ? (
                    <p>Loading...</p>
                ) : (
                    <>
                        {
                            time != "" ? (
                                <p className="font-bold my-3">
                                    Data Received Time: {time}
                                </p>
                            ) : null
                        }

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
        </>
    )
}