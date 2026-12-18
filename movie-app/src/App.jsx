import React from 'react';
import { useState } from 'react';
import './App.css';
import Card from './components/Card';
import movies from './data/movies.json';

const App = () => {
const [moviesList, setMoviesList] = useState(movies);

  const handleLike = (movieId) => {
    setMoviesList((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === movieId
          ? { ...movie, hasLiked: !movie.hasLiked }
          : movie
      )
    );
  };

  return (
    <div className="wrapper">
      {moviesList.map((movie) => (
        <Card
          key={movie.id}
          {...movie}
          handleLike={() => handleLike(movie.id)}
        />
      ))}
    </div>
  );

}


export default App;