interface RenderInfoProps {
    label: string
}

export default function RenderInfo({ label }: RenderInfoProps) {

    const time = new Date().toLocaleTimeString()

    return (
        <div className="my-3">
            <p className="font-bold text-brand dark:text-blue-300">
                {label}
            </p>

            <p>Time: {time}</p>
        </div>
    )
}