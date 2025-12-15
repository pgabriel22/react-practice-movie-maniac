import React from "react";
import "./MovieCard.css";
import type { Movie } from "../../../types/Movies";
import Star from "../../../assets/icons/star_rating.png";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <a
      href={`https://www.themoviedb.org/movie/${movie.id}`}
      target="_blank"
      className="movie_card"
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt="movie poster"
        className="movie_poster"
      />

      <div className="movie_details">
        <h3 className="align_center movie_details_heading">
          {movie.original_title}
        </h3>
        <div className="align_center movie_date_rate">
          <p>{movie.release_date}</p>
          <p>
            {(movie.vote_average ?? 0).toFixed(1)}
            <img src={Star} alt="rating icon" className="movie_card_icon" />
          </p>
          <p className="movie_description">
            {movie.overview.slice(0, 100) + "..."}
          </p>
        </div>
      </div>
    </a>
  );
};

export default MovieCard;
