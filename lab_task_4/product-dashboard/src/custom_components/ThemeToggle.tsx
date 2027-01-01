"use client"

import { useEffect, useState } from "react"
import Button from "./Button"

export default function ThemeToggle() {

    const [darkMode, setDarkMode] = useState<boolean>(false)

    useEffect(() => {

        const savedTheme = localStorage.getItem("theme")

        if (savedTheme == "dark") {

            document.documentElement.classList.add("dark")
            setDarkMode(true)

        }

    }, [])

    function changeTheme() {

        if (darkMode == false) {

            document.documentElement.classList.add("dark")
            localStorage.setItem("theme", "dark")
            setDarkMode(true)

        }
        else {

            document.documentElement.classList.remove("dark")
            localStorage.setItem("theme", "light")
            setDarkMode(false)

        }
    }

    return (
        <>
            <Button
                name={darkMode ? "Light Mode" : "Dark Mode"}
                variant="secondary"
                onClick={changeTheme}>
            </Button>
        </>
    )
}