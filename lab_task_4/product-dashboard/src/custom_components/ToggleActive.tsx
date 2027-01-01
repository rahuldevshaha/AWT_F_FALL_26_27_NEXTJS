"use client"

import { useState } from "react"
import type { Product } from "@/types/product"
import axios from "axios"
import Button from "./Button"
import ErrorAlert from "./ErrorAlert"

interface ToggleActiveProps {
    product: Product,
}

export default function ToggleActive({ product }: ToggleActiveProps) {

    const [isActive, setIsActive] = useState<boolean>(product.isActive)
    const [error, setError] = useState<string>("")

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
            <p className="my-2">
                Status:
                {
                    isActive ? (
                        <span className="bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200 text-sm px-2  rounded-full ml-2">
                            Active
                        </span>
                    ) : (
                        <span className="inactive bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-100 text-sm px-2 rounded-full ml-2">
                            Inactive
                        </span>
                    )
                }
            </p>

            <Button name="Toggle Active" variant="secondary"
                    onClick={toggleStatus}></Button>

            <ErrorAlert message={error}></ErrorAlert>
        </>
    )
}