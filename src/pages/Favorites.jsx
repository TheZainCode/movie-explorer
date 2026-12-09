import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import MovieGrid from "../features/movies/components/MovieGrid";

function Favorites() {
    const favorites = useSelector((state) => state.favoriteMovies?.favorites ?? []);

    return (
        <div className="min-h-screen bg-gray-950 text-white py-8 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white">
                        Favorite Movies
                    </h1>

                    <Link
                        to="/"
                        className="px-4 py-2 text-sm font-medium rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                        Back to Home
                    </Link>
                </div>

                {favorites.length > 0 ? (
                    <MovieGrid movies={favorites} />
                ) : (
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-10 text-center space-y-4">
                        <p className="text-gray-300 text-base font-medium">
                            No favorite movies yet.
                        </p>
                        <p className="text-gray-400 text-sm">
                            Tap the heart icon on any movie card or details page to save it here.
                        </p>
                        <div className="pt-2">
                            <Link
                                to="/"
                                className="inline-block px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                                Browse Movies
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Favorites;