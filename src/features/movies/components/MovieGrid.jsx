import MovieCard from "./MovieCard"; 

function MovieGrid({ movies }) {
    if (!movies || movies.length === 0) {
        return <p className="text-sm font-medium text-gray-400 text-center py-10">No movies available.</p>;
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 p-4">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} /> 
            ))}
        </div>
    );
}

export default MovieGrid;