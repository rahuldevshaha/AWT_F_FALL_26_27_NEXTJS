"use client"

import { useState } from "react"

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

    let [formData, setFormData] = useState<ProductFormData>(initialData)

    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault()
                submit(formData)
            }}>

                <label htmlFor="name">Product Name</label>

                <input type="text" id="name" value={formData.name}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               name: e.target.value
                           })
                       }}
                ></input>

                <br></br>

                <label htmlFor="description">Description</label>

                <input type="text" id="description" value={formData.description}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               description: e.target.value
                           })
                       }}
                ></input>

                <br></br>

                <label htmlFor="price">Price</label>

                <input type="number" id="price" step="any" value={formData.price}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               price: e.target.value
                           })
                       }}
                ></input>

                <br></br>

                <label htmlFor="stock">Stock</label>

                <input type="number" id="stock" value={formData.stock}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               stock: e.target.value
                           })
                       }}
                ></input>

                <br></br>

                <label htmlFor="category">Category</label>

                <input type="text" id="category" value={formData.category}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               category: e.target.value
                           })
                       }}
                ></input>

                <br></br>

                <label htmlFor="isActive">Active</label>

                <input type="checkbox" id="isActive"
                       checked={formData.isActive ?? true}
                       onChange={(e) => {
                           setFormData({
                               ...formData,
                               isActive: e.target.checked
                           })
                       }}
                ></input>

                <br></br>

                <button type="submit">Submit</button>

            </form>
        </>
    )
}