import { createContext, useContext, useEffect, useState } from 'react';
import api from '../lib/api';
import { dummyShowsData } from '../assets/assets';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [movies, setMovies] = useState(dummyShowsData);

  useEffect(() => {
    api.get('/api/shows').then(({ data }) => {
      if (data.movies?.length) {
        setMovies(data.movies.map((movie) => ({
          _id: movie.tmdbId,
          id: movie.tmdbId,
          title: movie.title,
          overview: movie.overview,
          poster_path: movie.posterPath,
          backdrop_path: movie.backdropPath,
          genres: movie.genres.map((name) => ({ name })),
          runtime: movie.runtime,
          release_date: movie.releaseDate,
          vote_average: movie.rating,
          trailerUrl: movie.trailerUrl,
          casts: [],
        })));
      }
    }).catch(() => {});
  }, []);

  return <AppContext.Provider value={{ movies }}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
