interface ErrorAlertProps {
    message: string
}

export default function ErrorAlert({ message }: ErrorAlertProps) {

    return (
        <>
            {
                message != "" ? (
                    <div role="alert"
                         className="bg-red-100 text-red-700 border border-red-400 dark:bg-red-900 dark:text-red-200 dark:border-red-600 rounded p-3 my-3">
                        {message}
                    </div>
                ) : null
            }
        </>
    )
}