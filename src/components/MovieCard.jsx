export default function MovieCard({ movie }) {
  return (
    <div className="my-5 bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/200"
        }
        alt={movie.Title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-white truncate">
          {movie.Title}
        </h2>
        <p className="text-gray-400 text-sm">{movie.Year}</p>
      </div>
    </div>
  );
}
