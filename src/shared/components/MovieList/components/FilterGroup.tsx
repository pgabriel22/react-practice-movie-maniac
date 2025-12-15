import React from "react";

type FilterGroupProps = {
  minRating: number;
  onRatingClick: (rate: number) => void;
};

const FilterGroup = ({ minRating, onRatingClick }: FilterGroupProps) => {
  const ratings: number[] = [8, 7, 6];
  return (
    <ul className="align_center movie_filter">
      {ratings.map((rate: number) => (
        <li
          key={rate}
          className={`movie_filter_item ${minRating === rate ? "active" : ""}`}
          onClick={() => onRatingClick(rate)}
        >
          {" "}
          {rate}+ Star
        </li>
      ))}
    </ul>
  );
};

export default FilterGroup;
