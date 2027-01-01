


import { Product } from "@/types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "Laptop",
        description: "Dell i5 Laptop",
        price: 65000,
        stock: 10,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-05"
    },
    {
        id: 2,
        name: "Mouse",
        description: "Wireless Mouse",
        price: 1200,
        stock: 20,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-02",
        updatedAt: "2026-12-06"
    },
    {
        id: 3,
        name: "Chair",
        description: "Office Chair",
        price: 5000,
        stock: 15,
        category: "Furniture",
        isActive: true,
        createdAt: "2026-12-03",
        updatedAt: "2026-12-07"
    },
    {
        id: 4,
        name: "Table",
        description: "Wooden Table",
        price: 8000,
        stock: 8,
        category: "Furniture",
        isActive: false,
        createdAt: "2026-12-04",
        updatedAt: "2026-12-08"
    },
    {
        id: 5,
        name: "Notebook",
        description: "A4 Size Notebook",
        price: 150,
        stock: 50,
        category: "Stationery",
        isActive: true,
        createdAt: "2026-12-05",
        updatedAt: "2026-12-09"
    },
    {
        id: 6,
        name: "Pen",
        description: null,
        price: 20,
        stock: 100,
        category: "Stationery",
        isActive: true,
        createdAt: "2026-12-06",
        updatedAt: "2026-12-10"
    }
]