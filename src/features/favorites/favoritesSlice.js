import { createSlice } from "@reduxjs/toolkit";

const FAVORITES_STORAGE_KEY = "favorite_movies";

const loadFavoritesFromStorage = () => {
    try {
        const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
        if (!savedFavorites) {
            return [];
        }
        const parsed = JSON.parse(savedFavorites);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const initialState = {
    favorites: loadFavoritesFromStorage(),
};

const favoritesSlice = createSlice({
    name: "favoriteMovies",
    initialState,
    reducers: {
        toggleFavorite: (state, action) => {
            const movie = action.payload;
            if (!movie || movie.id === null) {
                return;
            }

            const existingIndex = state.favorites.findIndex((item) => item.id === movie.id);
            if (existingIndex !== -1) {
                state.favorites.splice(existingIndex, 1);
            } else {
                state.favorites.push(movie);
            }
        },
        removeFavorite: (state, action) => {
            const targetId = typeof action.payload === "object" ? action.payload?.id : action.payload;
            state.favorites = state.favorites.filter((item) => item.id !== targetId);
        },
    },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;