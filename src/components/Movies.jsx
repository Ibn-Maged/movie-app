import Movie from "./Movie";

const Movies = ({ movies }) => {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <Movie key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default Movies;
