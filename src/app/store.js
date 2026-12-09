import { configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { movieApi } from "../services/movieApi";
import favoritesReducer, {
    toggleFavorite,
    removeFavorite,
} from "../features/favorites/favoritesSlice";

const FAVORITES_STORAGE_KEY = "favorite_movies";

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
    matcher: isAnyOf(toggleFavorite, removeFavorite),
    effect: (action, listenerApi) => {
        try {
            const state = listenerApi.getState();
            const favorites = state.favoriteMovies?.favorites ?? [];
            localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
        } catch {
            //Nothing
        }
    },
});

export const store = configureStore({
    reducer: {
        [movieApi.reducerPath]: movieApi.reducer,
        favoriteMovies: favoritesReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .prepend(listenerMiddleware.middleware)
            .concat(movieApi.middleware),
});