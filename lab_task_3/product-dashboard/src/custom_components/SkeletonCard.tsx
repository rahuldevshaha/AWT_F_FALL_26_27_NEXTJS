export default function SkeletonCard() {

    const cards = [1, 2, 3, 4, 5, 6]

    return (
        <div className="productGrid">
            {
                cards.map((c) => (
                    <div key={c}
                         className="bg-gray-200 dark:bg-gray-800 rounded-md p-4 h-64 animate-pulse">

                        <div className="bg-gray-300 dark:bg-gray-600 h-5 w-3/4 rounded mb-3"></div>

                        <div className="bg-gray-300 dark:bg-gray-600 h-4 w-1/2 rounded mb-3"></div>

                        <div className="bg-gray-300 dark:bg-gray-600 h-4 w-2/3 rounded mb-3"></div>

                        <div className="bg-gray-300 dark:bg-gray-600 h-4 w-1/2 rounded mb-3"></div>

                        <div className="bg-gray-300 dark:bg-gray-600 h-8 w-24 rounded mt-5"></div>

                    </div>
                ))
            }
        </div>
    )
}