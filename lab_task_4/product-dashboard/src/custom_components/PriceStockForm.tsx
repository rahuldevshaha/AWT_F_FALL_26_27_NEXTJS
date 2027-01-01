"use client"

import { useState } from "react"
import type { Product } from "@/types/product"
import axios from "axios"
import { useRouter } from "next/navigation"
import Button from "./Button"
import ErrorAlert from "./ErrorAlert"

type PriceStockData =
    {
        price: string,
        stock: string
    }

interface PriceStockProps {
    product: Product,
}

export default function PriceStockForm({ product }: PriceStockProps) {

    const router = useRouter()

    const [message, setMessage] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [submitted, setSubmitted] = useState<boolean>(false)

    const [formData, setFormData] = useState<PriceStockData>(
        {
            price: String(product.price),
            stock: String(product.stock)
        }
    )

    const inputStyle = "border rounded p-2 mb-3 w-full bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand dark:focus:ring-blue-400 "

    async function updateProduct() {

        setSubmitted(true)
        setMessage("")
        setError("")

        try {
            const data = {
                price: Number(formData.price),
                stock: Number(formData.stock)
            }

            const response = await axios.patch(
                "http://localhost:4000/products/" + product.id,
                data
            )

            setMessage(response.data.message)
            router.refresh()
        }
        catch (error) {
            if (axios.isAxiosError(error)) {

                const errorMessage = error.response?.data?.message

                if (Array.isArray(errorMessage)) {
                    setError(errorMessage.join(", "))
                }
                else {
                    setError(errorMessage ?? "Failed to update product")
                }
            }
            else {
                setError("Something went wrong")
            }
        }
    }

    return (
        <>
            <form className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white p-4 my-4 max-w-sm rounded-md"
                  onSubmit={(e) => {
                      e.preventDefault()
                      updateProduct()
                  }}>

                <label htmlFor="price" className="block font-bold mb-1">
                    Price
                </label>

                <input
                    className={inputStyle + (submitted && Number(formData.price) <= 0 ? "border-red-500" : "border-gray-400 dark:border-gray-500")}
                    type="number" id="price" step="any"
                    required
                    value={formData.price}
                    onInvalid={() => setSubmitted(true)}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            price: e.target.value
                        })
                    }}
                ></input>

                <label htmlFor="stock" className="block font-bold mb-1">
                    Stock
                </label>

                <input
                    className={inputStyle + (submitted && (formData.stock == "" || Number(formData.stock) < 0) ? "border-red-500" : "border-gray-400 dark:border-gray-500")}
                    type="number" id="stock"
                    required
                    value={formData.stock}
                    onInvalid={() => setSubmitted(true)}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            stock: e.target.value
                        })
                    }}
                ></input>

                <Button name="Update" variant="primary" type="submit"></Button>

            </form>

            <p className="text-green-700 dark:text-green-400">
                {message}
            </p>

            <ErrorAlert message={error}></ErrorAlert>
        </>
    )
}