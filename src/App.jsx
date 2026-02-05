import { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import "./style.css";

const API_KEY = "b45b8022";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("avengers");
  const [loading, setLoading] = useState(false);

  const fetchMovies = async (title) => {
    setLoading(true);
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${title}`);
    const data = await res.json();
    setMovies(data.Search || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchMovies(search);
  }, []);

  return (
    <div className="app">
      <h1>🎬 Movie App</h1>

      <SearchBar search={search} setSearch={setSearch} fetchMovies={fetchMovies} />

      {loading && <h2>Loading...</h2>}

      <div className="movie-container">
        {movies.length > 0
          ? movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
          : !loading && <h2>No Movies Found</h2>}
      </div>
    </div>
  );
}

export default App;

