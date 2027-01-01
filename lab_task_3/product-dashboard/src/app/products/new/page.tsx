"use client"

import ProductForm, { ProductFormData } from "@/custom_components/ProductForm"
import ErrorAlert from "@/custom_components/ErrorAlert"
import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AddProduct() {

    const [message, setMessage] = useState<string>("")
    const router = useRouter()

    const initialData: ProductFormData = {
        name: "",
        description: "",
        price: "",
        stock: "",
        category: ""
    }

    async function submit(data: ProductFormData) {

        setMessage("")

        try {
            const product = {
                name: data.name,
                description: data.description.trim() == "" ? undefined : data.description,
                price: Number(data.price),
                stock: data.stock.trim() == "" ? undefined : Number(data.stock),
                category: data.category,
                isActive: data.isActive
            }

            await axios.post(
                "http://localhost:4000/products",
                product
            )

            router.push("/products")
        }
        catch (error) {
            if (axios.isAxiosError(error)) {

                const errorMessage = error.response?.data?.message

                if (Array.isArray(errorMessage)) {
                    setMessage(errorMessage.join(", "))
                }
                else {
                    setMessage(errorMessage ?? "Failed to create product")
                }
            }
            else {
                setMessage("Something went wrong")
            }
        }
    }

    return (
        <>
            <h1>Add Product</h1>

            <ProductForm initialData={initialData} submit={submit}></ProductForm>

            <ErrorAlert message={message}></ErrorAlert>
        </>
    )
}