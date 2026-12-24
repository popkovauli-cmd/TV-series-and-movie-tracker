import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fetchPopularMovies,
  searchMoviesByKeyword,
  fetchMovieDetails,
} from '../api/kinopoiskApi';
import { supabase } from '../api/supabase';
import { useUserStore } from './useUserStore';

export const useMovieStore = create(
  persist(
    (set, get) => ({
      movies: [],
      loading: false,
      error: null,

      loadPopular: async () => {
        set({ loading: true, error: null });
        try {
          const apiMovies = await fetchPopularMovies();
          const userId = useUserStore.getState().user?.id;
          let savedList = get().movies.filter((m) => m.status !== 'none');

          if (userId) {
            const { data } = await supabase
              .from('user_movies')
              .select('*')
              .eq('user_id', userId);

            if (data && data.length > 0) {
              savedList = data.map((row) => ({
                id: row.movie_id,
                title: row.title,
                year: row.year,
                type: row.type,
                genre: row.genre,
                rating: Number(row.rating),
                poster: row.poster,
                description: 'Описание загружается...',
                cast: [],
                status: row.status,
                userRating: row.user_rating,
                note: row.note || '',
              }));
            }
          }

          const merged = apiMovies.map((item) => {
            const saved = savedList.find((m) => m.id === item.id);
            return saved
              ? {
                  ...item,
                  status: saved.status,
                  userRating: saved.userRating,
                  note: saved.note,
                }
              : item;
          });

          const extraSaved = savedList.filter(
            (m) => !merged.some((item) => item.id === m.id)
          );

          set({ movies: [...merged, ...extraSaved], loading: false });
        } catch (e) {
          set({ loading: false, error: 'Не удалось загрузить фильмы' });
        }
      },

      searchMovies: async (keyword) => {
        if (!keyword.trim()) return get().loadPopular();
        set({ loading: true, error: null });
        try {
          const found = await searchMoviesByKeyword(keyword);
          const existing = get().movies;
          const merged = found.map((item) => {
            const saved = existing.find((m) => m.id === item.id);
            return saved
              ? { ...item, status: saved.status, userRating: saved.userRating, note: saved.note }
              : item;
          });
          set({ movies: merged, loading: false });
        } catch (e) {
          set({ loading: false, error: 'Ошибка поиска' });
        }
      },

      loadMovieDetails: async (id) => {
        try {
          const details = await fetchMovieDetails(id);
          set((state) => ({
            movies: state.movies.map((m) => (m.id === id ? { ...m, ...details } : m)),
          }));
        } catch (e) {}
      },

      addToWatchlist: async (id) => {
        const movie = get().movies.find((m) => m.id === id);
        if (!movie) return;

        set((state) => ({
          movies: state.movies.map((m) =>
            m.id === id ? { ...m, status: 'watchlist' } : m
          ),
        }));

        const userId = useUserStore.getState().user?.id;
        if (userId) {
          await supabase.from('user_movies').upsert(
            {
              user_id: userId,
              movie_id: movie.id,
              title: movie.title,
              year: movie.year,
              type: movie.type,
              genre: movie.genre,
              rating: movie.rating,
              poster: movie.poster,
              status: 'watchlist',
              user_rating: movie.userRating,
              note: movie.note,
            },
            { onConflict: 'user_id,movie_id' }
          );
        }
      },

      markAsWatched: async (id, userRating = null, note = '') => {
        const movie = get().movies.find((m) => m.id === id);
        if (!movie) return;

        const finalRating = userRating ?? movie.userRating;

        set((state) => ({
          movies: state.movies.map((m) =>
            m.id === id
              ? { ...m, status: 'watched', userRating: finalRating, note }
              : m
          ),
        }));

        const userId = useUserStore.getState().user?.id;
        if (userId) {
          await supabase.from('user_movies').upsert(
            {
              user_id: userId,
              movie_id: movie.id,
              title: movie.title,
              year: movie.year,
              type: movie.type,
              genre: movie.genre,
              rating: movie.rating,
              poster: movie.poster,
              status: 'watched',
              user_rating: finalRating,
              note,
            },
            { onConflict: 'user_id,movie_id' }
          );
        }
      },

      removeFromList: async (id) => {
        set((state) => ({
          movies: state.movies.map((m) =>
            m.id === id ? { ...m, status: 'none', userRating: null, note: '' } : m
          ),
        }));

        const userId = useUserStore.getState().user?.id;
        if (userId) {
          await supabase
            .from('user_movies')
            .delete()
            .eq('user_id', userId)
            .eq('movie_id', id);
        }
      },
    }),
    {
      name: 'kinotracker-movies-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
