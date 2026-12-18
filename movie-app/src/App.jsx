import React from 'react';
import './App.css';
import Card from './components/Card';
import movies from './data/movies.json';

const App = () => {
console.log(movies);
  return (
    <>
       <div className="wrapper">
  {movies.map((movie) => (
      <Card
        key={movie.id}
        title={movie.title}
        year={movie.year}
        certificate={movie.certificate}
        duration={movie.duration}
        image={movie.poster}
      />
    ))}
    </div>
    </>
  )
}


export default App;