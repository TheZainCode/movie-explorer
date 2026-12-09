function MovieCardSkeleton() {
    return (
        <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden flex flex-col">
            <div className="animate-pulse aspect-[2/3] bg-gray-800 w-full"></div>

            <div className="p-4 flex flex-col flex-grow justify-between gap-3">
                <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4"></div>

                <div className="flex justify-between items-center">
                    <div className="h-3 bg-gray-800 rounded animate-pulse w-1/4"></div>
                    <div className="h-3 bg-gray-800 rounded animate-pulse w-1/6"></div>
                </div>
            </div>
        </div>
    );
}

export default MovieCardSkeleton;