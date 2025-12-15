import React from "react";
import "./App.css";
import NavBar from "../shared/components/NavBar/NavBar";
import MovieList from "../shared/components/MovieList/MovieList";

const App = () => {
  return (
    <div className="app">
      <NavBar />

      <MovieList />
    </div>
  );
};

export default App;
