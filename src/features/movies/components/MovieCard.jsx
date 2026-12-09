import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import FavoriteButton from "../../favorites/components/FavoriteButton";

function MovieCard({ movie }) {
    const getFormattedRating = (rating) => {
        if (typeof rating === 'number' && !isNaN(rating)) {
            return rating.toFixed(1);
        }
        return 'N/A';
    };

    return (
        <Link to={`/movie/${movie.id}`} className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col border border-gray-700 focus:outline-none focus-visible:ring-2  focus-visible:ring-blue-600 ring-offset-2">
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-gray-800 flex items-center justify-center">
            <div className="absolute top-2.5 right-2.5 z-10">
                    <FavoriteButton movie={movie} />
                </div>
                {movie.poster_path ? (
                    <img 
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                        alt={movie.title ? `${movie.title} Movie Poster` : "Movie Poster"}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="text-gray-500 text-xs text-center p-4 font-medium">
                        No Poster Available
                    </div>
                )}
            </div>

            <div className="p-4 flex flex-col flex-grow justify-between gap-2">
                <h3 className="font-bold text-white text-base truncate" title={movie.title}>
                    {movie.title || "Untitled Movie"}
                </h3>

                <div className="flex justify-between items-center text-sm text-gray-400 font-medium">
                    <p>{movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</p>

                    <div className="flex items-center gap-1 text-yellow-400">
                        <Star aria-hidden="true" className="w-4 h-4 fill-current" />
                        <span>{getFormattedRating(movie.vote_average)}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default MovieCard;