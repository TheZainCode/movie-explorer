import { Star, Clock, Calendar } from "lucide-react";
import { useParams } from "react-router-dom";
import { useGetMovieDetailsQuery } from "../services/movieApi";
import FavoriteButton from "../features/favorites/components/FavoriteButton";

function MovieDetails() {
    const { movieId } = useParams();
    const { data: movie, isLoading, error, refetch } = useGetMovieDetailsQuery(movieId);

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center min-h-screen w-full mx-auto gap-3 bg-gray-950 px-4">
                <p className="text-sm font-medium text-red-500">Failed to fetch movie!</p>
                <button
                    type="button"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm cursor-pointer"
                    onClick={() => refetch()}
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-950 p-6 flex items-center justify-center">
                <div className="w-full max-w-5xl bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3 animate-pulse">
                    <div className="md:col-span-1 bg-gray-800 min-h-[360px]" />

                    <div className="md:col-span-2 p-6 sm:p-8 space-y-5">
                        <div className="h-8 bg-gray-800 rounded w-2/3" />
                        <div className="flex gap-3">
                            <div className="h-8 bg-gray-800 rounded-lg w-28" />
                            <div className="h-8 bg-gray-800 rounded-lg w-24" />
                            <div className="h-8 bg-gray-800 rounded-lg w-20" />
                        </div>
                        <div className="flex gap-2">
                            <div className="h-6 bg-gray-800 rounded-full w-20" />
                            <div className="h-6 bg-gray-800 rounded-full w-24" />
                        </div>
                        <div className="space-y-2 pt-2">
                            <div className="h-4 bg-gray-800 rounded w-full" />
                            <div className="h-4 bg-gray-800 rounded w-11/12" />
                            <div className="h-4 bg-gray-800 rounded w-4/5" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!movie) {
        return (
            <p className="text-sm font-medium text-gray-400 min-h-screen w-full flex items-center justify-center bg-gray-950">
                Movie not found!
            </p>
        );
    }

    const imagePath = movie.backdrop_path || movie.poster_path;
    const title = movie.title || movie.original_title || "Untitled Movie";

    return (
        <div className="min-h-screen bg-gray-950 text-white py-8 px-4 sm:px-6">
            <div className="max-w-5xl mx-auto bg-gray-900 shadow-xl rounded-2xl overflow-hidden border border-gray-700 grid grid-cols-1 md:grid-cols-3">
                <div className="md:col-span-1 bg-gray-800 flex items-center justify-center overflow-hidden min-h-[340px]">
                    {imagePath ? (
                        <img
                            src={`https://image.tmdb.org/t/p/w500${imagePath}`}
                            alt={`${title} Poster`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="text-xs text-gray-400 font-medium text-center p-4">
                            No Image Available!
                        </div>
                    )}
                </div>

                <div className="md:col-span-2 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                                {title}
                            </h1>
                            <FavoriteButton movie={movie} />
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 font-medium">
                            <div className="flex items-center gap-1.5 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700">
                                <Calendar aria-hidden="true" className="w-4 h-4 text-blue-400" />
                                <span>{movie.release_date || "Release date N/A"}</span>
                            </div>

                            <div className="flex items-center gap-1.5 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700">
                                <Clock aria-hidden="true" className="w-4 h-4 text-emerald-400" />
                                <span>{movie.runtime ? `${movie.runtime} min` : "Runtime N/A"}</span>
                            </div>

                            <div className="flex items-center gap-1.5 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700 text-yellow-400">
                                <Star aria-hidden="true" className="w-4 h-4 fill-current" />
                                <span>
                                    {typeof movie.vote_average === "number"
                                        ? movie.vote_average.toFixed(1)
                                        : "N/A"}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {movie.genres && movie.genres.length > 0 ? (
                                movie.genres.map((genre) => (
                                    <span
                                        key={genre.id}
                                        className="px-3 py-1 text-xs font-medium bg-gray-800 text-gray-200 rounded-full border border-gray-600"
                                    >
                                        {genre.name}
                                    </span>
                                ))
                            ) : (
                                <span className="text-xs text-gray-400">Genres not available</span>
                            )}
                        </div>

                        <div className="pt-2">
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-2">
                                Overview
                            </h2>
                            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                {movie.overview || "No overview available for this movie."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetails;