import Link from "next/link"

export default function Rendering() {

    return (
        <>
            <h1 className="text-2xl font-bold text-brand dark:text-blue-300">
                Rendering
            </h1>

            <div className="flex flex-col gap-3 mt-4">

                <Link href={"/rendering/csr"}>
                    Client-Side Rendering (CSR)
                </Link>

                <Link href={"/rendering/ssr"}>
                    Server-Side Rendering (SSR)
                </Link>

                <Link href={"/rendering/ssg"}>
                    Static Site Generation (SSG)
                </Link>

            </div>
        </>
    )
}