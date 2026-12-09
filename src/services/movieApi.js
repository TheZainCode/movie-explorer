import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const movieApi=createApi({
    reducerPath: "movieApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://api.themoviedb.org/3/",
        prepareHeaders: (headers)=>{
            const token=import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;
            if(token){
                headers.set('Authorization',`Bearer ${token}`);
            }
            headers.set("accept","application/json");
            return headers;
        }
    }),
    endpoints : (builder)=>({
        getPopularMovies: builder.query({
            query: (page=1)=> `movie/popular?page=${page}`,
        }),
        searchMovies: builder.query({
            query: (searchTerm)=> `search/movie?query=${encodeURIComponent(searchTerm)}`,
        }),
        getMovieDetails: builder.query({
            query: (movieId)=> `movie/${movieId}`
        })
    }),
});
export const { useGetPopularMoviesQuery, useSearchMoviesQuery, useGetMovieDetailsQuery }=movieApi;