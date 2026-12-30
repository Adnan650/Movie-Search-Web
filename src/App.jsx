import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import { useEffect, useState } from "react";

const API = "https://api.tvmaze.com";

function App() {
  const [search, setSearch] = useState("dark");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchMovie(searchValue) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `${API}/search/shows?q=${encodeURIComponent(searchValue)}`,
      );
      if (!response.ok) {
        throw new Error("Unable to fetch movies");
      }

      const data = await response.json();
      setMovies(data);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMovie("dark");
  }, []);

  const handleSearch = () => {
    if (search.trim()) {
      fetchMovie(search.trim());
    }
  };

  return (
    <div className="app">
      <Header />
      <SearchBar search={search} setSearch={setSearch} onSearch={handleSearch} />
      <h2>Explore Movies & Shows</h2>
      {loading && <p className="message">Loading Movies</p>}
      {!loading && error && <p className="error">{error}</p>}
      {!loading && !error && movies.length === 0 && (
        <p className="message">No Movies Found</p>
      )}
      {!loading && !error && (
        <div className="movie-container">
          {movies.map((item) => {
            return <MovieCard key={item.show.id} movie={item.show} />;
          })}
        </div>
      )}
    </div>
  );
}

export default App;
