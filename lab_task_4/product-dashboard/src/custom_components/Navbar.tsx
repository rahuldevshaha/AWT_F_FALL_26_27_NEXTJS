"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import Button from "./Button"
import ThemeToggle from "./ThemeToggle"

export default function Navbar() {

    const pathname = usePathname()

    const [menuOpen, setMenuOpen] = useState<boolean>(false)

    function toggleMenu() {
        setMenuOpen(!menuOpen)
    }

    function closeMenu() {
        setMenuOpen(false)
    }

    return (
        <nav className="bg-gray-100 dark:bg-gray-800 p-4 border-b border-gray-300 dark:border-gray-600">

            <div className="flex flex-wrap items-center justify-between">

                <div className="md:hidden">
                    <Button name={menuOpen ? "Close" : "Menu"}
                            variant="primary"
                            onClick={toggleMenu}></Button>
                </div>

                <div className={menuOpen ?
                    "flex flex-col gap-3 mt-3 w-full order-last md:order-none md:w-auto md:flex-row md:mt-0 md:gap-5" :
                    "hidden md:flex md:gap-5"}>

                    <Link href={"/"}
                          onClick={closeMenu}
                          className={pathname === "/" ? "text-brand dark:text-blue-300 font-bold underline" : "text-black dark:text-white hover:text-brand-dark dark:hover:text-blue-300"}>
                        Home
                    </Link>

                    <Link href={"/products"}
                          onClick={closeMenu}
                          className={pathname === "/products" ? "text-brand dark:text-blue-300 font-bold underline" : "text-black dark:text-white hover:text-brand-dark dark:hover:text-blue-300"}>
                        Products
                    </Link>

                    <Link href={"/rendering"}
                          onClick={closeMenu}
                          className={pathname.startsWith("/rendering") ? "text-brand dark:text-blue-300 font-bold underline" : "text-black dark:text-white hover:text-brand-dark dark:hover:text-blue-300"}>
                        Rendering
                    </Link>

                    <Link href={"/about"}
                          onClick={closeMenu}
                          className={pathname === "/about" ? "text-brand dark:text-blue-300 font-bold underline" : "text-black dark:text-white hover:text-brand-dark dark:hover:text-blue-300"}>
                        About
                    </Link>

                    <Link href={"/help"}
                          onClick={closeMenu}
                          className={pathname === "/help" ? "text-brand dark:text-blue-300 font-bold underline" : "text-black dark:text-white hover:text-brand-dark dark:hover:text-blue-300"}>
                        Help
                    </Link>

                </div>

                <ThemeToggle></ThemeToggle>

            </div>

        </nav>
    )
}