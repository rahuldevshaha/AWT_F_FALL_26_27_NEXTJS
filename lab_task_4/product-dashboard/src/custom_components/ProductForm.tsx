"use client"

import { useState } from "react"
import Button from "./Button"

export type ProductFormData =
    {
        name: string,
        description: string,
        price: string,
        stock: string,
        category: string,
        isActive?: boolean
    }

interface ProductFormProps {
    initialData: ProductFormData,
    submit: (data: ProductFormData) => void
}

export default function ProductForm({ initialData, submit }: ProductFormProps) {

    const [formData, setFormData] = useState<ProductFormData>(initialData)
    const [submitted, setSubmitted] = useState<boolean>(false)

    const inputStyle = "border rounded p-2 mb-3 w-full bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand dark:focus:ring-blue-400 "

    return (
        <>
            <form className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white p-4 m-4 max-w-md rounded-md"
                  onSubmit={(e) => {
                      e.preventDefault()
                      setSubmitted(true)
                      submit(formData)
                  }}>

                <label htmlFor="name" className="block font-bold mb-1">
                    Product Name
                </label>

                <input
                    className={inputStyle + (submitted && formData.name.trim() == "" ? "border-red-500" : "border-gray-400 dark:border-gray-500")}
                    type="text" id="name" value={formData.name}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            name: e.target.value
                        })
                    }}
                ></input>

                <label htmlFor="description" className="block font-bold mb-1">
                    Description
                </label>

                <input className={inputStyle + "border-gray-400 dark:border-gray-500"}
                       type="text" id="description" value={formData.description}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               description: e.target.value
                           })
                       }}
                ></input>

                <label htmlFor="price" className="block font-bold mb-1">
                    Price
                </label>

                <input
                    className={inputStyle + (submitted && Number(formData.price) <= 0 ? "border-red-500" : "border-gray-400 dark:border-gray-500")}
                    type="number" id="price" step="any" value={formData.price}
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
                    className={inputStyle + (submitted && Number(formData.stock) < 0 ? "border-red-500" : "border-gray-400 dark:border-gray-500")}
                    type="number" id="stock" value={formData.stock}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            stock: e.target.value
                        })
                    }}
                ></input>

                <label htmlFor="category" className="block font-bold mb-1">
                    Category
                </label>

                <input
                    className={inputStyle + (submitted && formData.category.trim() == "" ? "border-red-500" : "border-gray-400 dark:border-gray-500")}
                    type="text" id="category" value={formData.category}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            category: e.target.value
                        })
                    }}
                ></input>

                <label htmlFor="isActive" className="font-bold mr-2">
                    Active
                </label>

                <input type="checkbox" id="isActive"
                       className="accent-brand focus:ring-2 focus:ring-brand dark:focus:ring-blue-400"
                       checked={formData.isActive ?? true}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               isActive: e.target.checked
                           })
                       }}
                ></input>

                <br></br>

                <Button name="Submit" variant="primary" type="submit"></Button>

            </form>
        </>
    )
}