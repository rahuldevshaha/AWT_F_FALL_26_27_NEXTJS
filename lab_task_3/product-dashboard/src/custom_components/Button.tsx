interface ButtonProps {
    name: string,
    variant: "primary" | "secondary" | "danger",
    type?: "button" | "submit",
    onClick?: () => void,
    disabled?: boolean
}

export default function Button({ name, variant, type = "button", onClick, disabled }: ButtonProps) {

    let buttonColor = ""

    if (variant == "primary") {
        buttonColor = "bg-brand enabled:hover:bg-brand-dark dark:bg-blue-600 dark:enabled:hover:bg-blue-700"
    }
    else if (variant == "secondary") {
        buttonColor = "bg-gray-600 enabled:hover:bg-gray-700 dark:bg-gray-600 dark:enabled:hover:bg-gray-500"
    }
    else if (variant == "danger") {
        buttonColor = "bg-red-600 enabled:hover:bg-red-700 dark:bg-red-700 dark:enabled:hover:bg-red-800"
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={"text-white px-3  rounded my-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed " + buttonColor}>
            {name}
        </button>
    )
}