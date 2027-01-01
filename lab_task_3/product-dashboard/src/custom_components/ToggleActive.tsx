"use client"

import { useState } from "react"
import type { Product } from "@/types/product"
import axios from "axios"

interface ToggleActiveProps {
    product: Product,
}

export default function ToggleActive({ product }: ToggleActiveProps) {

    let [isActive, setIsActive] = useState<boolean>(product.isActive)
    let [error, setError] = useState<string>("")

    async function toggleStatus() {

        try {
            setError("")

            const response = await axios.patch<{ data: Product }>(
                "http://localhost:4000/products/" + product.id + "/toggle"
            )

            setIsActive(response.data.data.isActive)
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setError(error.response?.data?.message ?? "Failed to toggle status")
            }
            else {
                setError("Something went wrong")
            }
        }
    }

    return (
        <>
            <p>Status: {isActive ? "Active" : "Inactive"}</p>

            <button onClick={toggleStatus}>Toggle Active</button>

            <p>{error}</p>
        </>
    )
}