import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

const API_KEY = "bbd81bac";
const BASE_URL = "https://www.omdbapi.com/";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(false);

  const fetchMovies = async (query) => {
    if (!query || query.trim() === "") {
      setError("Please enter a valid movie name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "No movies found. Try another keyword.");
        setMovies([]);
      }
    } catch (err) {
      setError("Failed to fetch movies. Please try again.");
    }

    setLoading(false);
  };

  const handleRetry = () => setRetry(!retry);

  useEffect(() => {
    fetchMovies("Avengers"); // Default search on page load
  }, [retry]);

  return (
    <div className="bg-gray-900 min-h-screen text-gray-100">
      <Header />
      <div className="container mx-auto px-4">
        <SearchBar onSearch={fetchMovies} />
        {loading && (
          <p className="text-blue-400 text-center mt-6 text-lg font-semibold">
            Loading movies...
          </p>
        )}
        {error && (
          <div className="text-center mt-6">
            <p className="text-red-500 font-medium">{error}</p>
            <button
              onClick={handleRetry}
              className="mt-4 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg text-white font-semibold transition"
            >
              Retry
            </button>
          </div>
        )}
        {!loading && !error && <MovieList movies={movies} />}
      </div>
    </div>
  );
}
