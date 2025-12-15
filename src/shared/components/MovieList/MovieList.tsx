import React, { useEffect, useState } from "react";

import "./MovieList.css";
import type { Movie } from "../../../types/Movies";
import { fetchPopularMovies } from "../../../api/movieAPI";
import Popular from "../../../assets/icons/popular_movie.gif";
import MovieCard from "../MovieCard/MovieCard";
import FilterGroup from "./components/FilterGroup";

const MovieList = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filterMovies, setFilterMovies] = useState<Movie[]>([]);
  const [minRating, setminRating] = useState<number>(0);

  useEffect(() => {
    const getMovies = async () => {
      const popularMovies = await fetchPopularMovies();
      setMovies(popularMovies);
      setFilterMovies(popularMovies);
    };
    getMovies();
  }, []);

  const handleFilter = (rate: number) => {
    if (rate === minRating) {
      setminRating(0);
      setFilterMovies(movies);
    } else {
      setminRating(rate);

      const filtered = movies.filter((movie) => movie.vote_average >= rate);
      setFilterMovies(filtered);
    }
  };

  return (
    <section className="movie_list">
      <header className="align_center movie_list_header">
        <h2 className="align_center movie_list_heading">
          Popular{" "}
          <img src={Popular} alt="popular movie" className="navbar_icon" />
        </h2>

        <div className="align_center movie_list_fs">
          <FilterGroup minRating={minRating} onRatingClick={handleFilter} />

          <select name="" id="" className="movie_sorting">
            <option value="">Sort By</option>
            <option value="">Date</option>
            <option value="">Rating</option>
          </select>

          <select name="" id="" className="movie_sorting">
            <option value="">Ascending</option>
            <option value="">Descending</option>
          </select>
        </div>
      </header>
      <div className="movie_cards">
        {filterMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
