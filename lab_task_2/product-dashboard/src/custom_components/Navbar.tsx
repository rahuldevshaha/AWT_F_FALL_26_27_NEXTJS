"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {

    let pathname = usePathname()

    return (
        <nav>
            <Link href={"/"} className={pathname === "/" ? "active" : ""}>Home</Link>
            <Link href={"/products"} className={pathname === "/products" ? "active" : ""}>Products</Link>
            <Link href={"/about"} className={pathname === "/about" ? "active" : ""}>About</Link>
            <Link href={"/help"} className={pathname === "/help" ? "active" : ""}>Help</Link>
        </nav>
    )
}