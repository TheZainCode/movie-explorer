# Movie Explorer

A responsive movie discovery web application built with React, Redux Toolkit, RTK Query, and Tailwind CSS.

## Overview

Movie Explorer lets users browse popular movies, load additional pages smoothly, search for titles with debouncing, view individual movie details, and manage a saved favorites list. It also includes loading skeletons, error recovery states, and a custom 404 page for invalid routes.

## Key Features

- **Popular Movies & Load More:** Displays trending/popular titles with page-by-page loading and retry support when a request fails.
- **Debounced Search:** Filters movies cleanly without firing excessive requests on every keystroke, complete with empty-state and error messages.
- **Movie Details View:** Dynamic routing to inspect full details for a selected movie.
- **Favorites Management:** Save and manage favorite movies backed by state and listener logic.
- **Clean UI & Fallbacks:** Dark-themed layout with skeleton placeholders and a `NotFound` page for unmatched URLs.

## Built With

- React
- Redux Toolkit & RTK Query
- React Router
- Tailwind CSS