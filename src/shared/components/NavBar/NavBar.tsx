import React from "react";
import "./NavBar.css";
import Popular from "../../../assets/icons/popular_movie.gif";
import Top from "../../../assets/icons/top_movie.gif";
import Upcoming from "../../../assets/icons/upcoming_movie.gif";

const NavBar = () => {
  return (
    <nav className="navbar">
      <h1>Movie Maniac</h1>

      <div className="navbar_links">
        <a href="">
          Popular{" "}
          <img src={Popular} alt="popular movie" className="navbar_icon" />
        </a>
        <a href="">
          Top Rated <img src={Top} alt="top movie" className="navbar_icon" />
        </a>
        <a href="">
          Upcoming{" "}
          <img src={Upcoming} alt="upcoming movie" className="navbar_icon" />
        </a>
      </div>
    </nav>
  );
};

export default NavBar;
