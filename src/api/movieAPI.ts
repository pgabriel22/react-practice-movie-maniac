import type { Movie } from "../types/Movies";

const API_KEY = "35624ea449fda735088517369c9deef6";
const BASE_URL = "https://api.themoviedb.org/3/movie";

export const fetchPopularMovies = async (): Promise<Movie[]> => {
  const response = await fetch(`${BASE_URL}/popular?api_key=${API_KEY}`);
  const data = await response.json();

  return data.results as Movie[];
};

export const fetchTopRateMovies = async (): Promise<Movie[]> => {
  const response = await fetch(`${BASE_URL}/top_rate?api_key=${API_KEY}`);
  const data = await response.json();

  return data.results as Movie[];
};

export const fetchUpcomingMovies = async (): Promise<Movie[]> => {
  const response = await fetch(`${BASE_URL}/upcoming?api_key=${API_KEY}`);
  const data = await response.json();

  return data.results as Movie[];
};
