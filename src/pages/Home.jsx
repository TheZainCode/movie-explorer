import { useState, useEffect, useCallback } from "react";
import SearchBar from "../features/movies/components/SearchBar";
import { useGetPopularMoviesQuery, useSearchMoviesQuery } from "../services/movieApi";
import MovieGrid from "../features/movies/components/MovieGrid";
import MovieCardSkeleton from "../features/movies/components/MovieCardSkeleton";

function PopularPageSection({
    page,
    showHeading,
    onLoadedMeta,
    onFetchingChange,
    onPageErrorChange,
}) {
    const { data, error, isFetching, refetch } = useGetPopularMoviesQuery(page);

    useEffect(() => {
        if (data?.total_pages && onLoadedMeta) {
            onLoadedMeta(data.total_pages);
        }
    }, [data?.total_pages, onLoadedMeta]);

    useEffect(() => {
        if (onFetchingChange) {
            onFetchingChange(page, isFetching);
        }
    }, [page, isFetching, onFetchingChange]);

    useEffect(() => {
        if (onPageErrorChange) {
            onPageErrorChange(page, Boolean(error));
        }
    }, [page, error, onPageErrorChange]);

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center py-10 gap-3">
                <p className="text-sm font-medium text-red-500">
                    Failed to fetch page {page} movies!
                </p>
                <button
                    type="button"
                    onClick={() => refetch()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (isFetching && !data?.results) {
        return (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {Array(10)
                    .fill(0)
                    .map((_, index) => (
                        <MovieCardSkeleton key={index} />
                    ))}
            </div>
        );
    }

    const movies = data?.results || [];

    return (
        <div className={page > 1 ? "mt-6" : ""}>
            {showHeading && (
                <h1 className="text-3xl font-bold text-white mb-6">Popular Movies</h1>
            )}
            <MovieGrid movies={movies} />
        </div>
    );
}

function Home() {
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoadingNextPage, setIsLoadingNextPage] = useState(false);
    const [currentPageHasError, setCurrentPageHasError] = useState(false);

    const trimmedSearch = searchTerm.trim();
    const isSearching = trimmedSearch.length > 0;

    const {
        data: searchData,
        error: searchError,
        isFetching: isSearchFetching,
        refetch: refetchSearch,
    } = useSearchMoviesQuery(trimmedSearch, {
        skip: !isSearching,
    });

    const handleSearchChange = useCallback((term) => {
        setSearchTerm(term);
        setCurrentPage(1);
        setIsLoadingNextPage(false);
        setCurrentPageHasError(false);
    }, []);

    const handleFetchingChange = useCallback(
        (page, fetching) => {
            if (page === currentPage) {
                setIsLoadingNextPage(fetching);
            }
        },
        [currentPage]
    );

    const handlePageErrorChange = useCallback(
        (page, hasError) => {
            if (page === currentPage) {
                setCurrentPageHasError(hasError);
                if (hasError) {
                    setIsLoadingNextPage(false);
                }
            }
        },
        [currentPage]
    );

    const pagesToRender = Array.from({ length: currentPage }, (_, i) => i + 1);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <SearchBar onSearch={handleSearchChange} />
            </div>

            {isSearching ? (
                <>
                    <h1 className="text-3xl font-bold text-white mb-6">
                        Search Results for "{trimmedSearch}"
                    </h1>

                    {searchError ? (
                        <div className="flex flex-col justify-center items-center min-h-[40vh] gap-3">
                            <p className="text-sm font-medium text-red-500">
                                Failed to fetch search results!
                            </p>
                            <button
                                type="button"
                                onClick={() => refetchSearch()}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : isSearchFetching ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {Array(10)
                                .fill(0)
                                .map((_, index) => (
                                    <MovieCardSkeleton key={index} />
                                ))}
                        </div>
                    ) : (searchData?.results || []).length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-slate-400 text-base">
                                No movies found for "{trimmedSearch}". Try another search term.
                            </p>
                        </div>
                    ) : (
                        <MovieGrid movies={searchData?.results || []} />
                    )}
                </>
            ) : (
                <>
                    {pagesToRender.map((pageNum) => (
                        <PopularPageSection
                            key={pageNum}
                            page={pageNum}
                            showHeading={pageNum === 1}
                            onLoadedMeta={setTotalPages}
                            onFetchingChange={handleFetchingChange}
                            onPageErrorChange={handlePageErrorChange}
                        />
                    ))}

                    {currentPage < totalPages && (
                        <div className="mt-8 flex justify-center">
                            <button
                                type="button"
                                disabled={isLoadingNextPage || currentPageHasError}
                                onClick={() => {
                                    setIsLoadingNextPage(true);
                                    setCurrentPageHasError(false);
                                    setCurrentPage((prev) => prev + 1);
                                }}
                                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium text-sm"
                            >
                                {isLoadingNextPage ? "Loading more..." : "Load More"}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default Home;