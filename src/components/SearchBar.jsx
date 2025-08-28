import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === "") {
      setError("Please enter a movie name.");
      return;
    }
    setError("");
    onSearch(query);
  };

  return (
    <div className="flex flex-col items-center mt-8">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-xl bg-gray-800 rounded-lg overflow-hidden shadow-md"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
          className="flex-1 px-4 py-3 bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-6 text-white font-semibold transition"
        >
          Search
        </button>
      </form>
      {error && <p className="text-red-500 mt-3">{error}</p>}
    </div>
  );
}
