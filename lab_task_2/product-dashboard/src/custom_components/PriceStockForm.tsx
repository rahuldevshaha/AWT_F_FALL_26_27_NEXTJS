"use client"

import { useState } from "react"
import type { Product } from "@/types/product"
import axios from "axios"
import { useRouter } from "next/navigation"

type PriceStockData =
    {
        price: string,
        stock: string
    }

interface PriceStockProps {
    product: Product,
}

export default function PriceStockForm({ product }: PriceStockProps) {

    let router = useRouter()
    let [message, setMessage] = useState<string>("")

    let [formData, setFormData] = useState<PriceStockData>(
        {
            price: String(product.price),
            stock: String(product.stock)
        }
    )

    async function updateProduct() {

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
                    setMessage(errorMessage.join(", "))
                }
                else {
                    setMessage(errorMessage ?? "Failed to update product")
                }
            }
            else {
                setMessage("Something went wrong")
            }
        }
    }

    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault()
                updateProduct()
            }}>

                <label htmlFor="price">Price</label>

                <input type="number" id="price" step="any"
                       required
                       value={formData.price}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               price: e.target.value
                           })
                       }}
                ></input>

                <br></br>

                <label htmlFor="stock">Stock</label>

                <input type="number" id="stock"
                       required
                       value={formData.stock}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               stock: e.target.value
                           })
                       }}
                ></input>

                <br></br>

                <button type="submit">Update</button>

            </form>

            <p>{message}</p>
        </>
    )
}