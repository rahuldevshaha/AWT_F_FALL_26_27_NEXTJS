"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import ProductForm, { ProductFormData } from "@/custom_components/ProductForm"
import { Product } from "@/types/product"
import axios from "axios"

export default function EditProduct() {

    let params = useParams<{ id: string }>()
    let router = useRouter()

    let [product, setProduct] = useState<Product | null>(null)
    let [loading, setLoading] = useState<boolean>(true)
    let [error, setError] = useState<string>("")
    let [message, setMessage] = useState<string>("")

    useEffect(() => {

        async function loadData() {

            try {
                const response = await axios.get<{ data: Product }>(
                    "http://localhost:4000/products/" + params.id
                )

                setProduct(response.data.data)
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setError(error.response?.data?.message ?? "Failed to load product")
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

    }, [params.id])

    async function submit(data: ProductFormData) {

        try {
            const updatedProduct = {
                name: data.name,
                description: data.description.trim() == "" ? null : data.description,
                price: Number(data.price),
                stock: Number(data.stock),
                category: data.category,
                isActive: data.isActive ?? true
            }

            await axios.put(
                "http://localhost:4000/products/" + params.id,
                updatedProduct
            )

            router.push("/products/" + params.id)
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

    if (loading) {
        return <p>Loading...</p>
    }

    if (error != "") {
        return <p>{error}</p>
    }

    if (!product) {
        return <p>Product not found</p>
    }

    const initialData: ProductFormData = {
        name: product.name,
        description: product.description ?? "",
        price: String(product.price),
        stock: String(product.stock),
        category: product.category,
        isActive: product.isActive
    }

    return (
        <>
            <h1>Edit Product</h1>

            <ProductForm initialData={initialData} submit={submit}></ProductForm>

            <p>{message}</p>
        </>
    )
}