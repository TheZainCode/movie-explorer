import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../favoritesSlice";

function FavoriteButton({ movie }) {
    const dispatch = useDispatch();
    const isFavorite = useSelector((state) =>
        Boolean(movie && state.favoriteMovies?.favorites?.some((item) => item.id === movie.id))
    );

    const handleClick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!movie || movie.id == null) {
            return;
        }

        dispatch(toggleFavorite(movie));
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={isFavorite}
            className="p-2 rounded-full bg-gray-950/80 hover:bg-gray-800 border border-gray-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
        >
            <Heart
                aria-hidden="true"
                className={`w-4 h-4 transition-colors ${
                    isFavorite ? "text-red-500 fill-current" : "text-gray-300"
                }`}
            />
        </button>
    );
}

export default FavoriteButton;