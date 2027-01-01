"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import ProductForm, { ProductFormData } from "@/custom_components/ProductForm"
import ErrorAlert from "@/custom_components/ErrorAlert"
import SkeletonCard from "@/custom_components/SkeletonCard"
import { Product } from "@/types/product"
import axios from "axios"

export default function EditProduct() {

    const params = useParams<{ id: string }>()
    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")
    const [message, setMessage] = useState<string>("")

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

        setMessage("")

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
        return <SkeletonCard></SkeletonCard>
    }

    if (error != "") {
        return <ErrorAlert message={error}></ErrorAlert>
    }

    if (!product) {
        return <ErrorAlert message="Product not found"></ErrorAlert>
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

            <ErrorAlert message={message}></ErrorAlert>
        </>
    )
}