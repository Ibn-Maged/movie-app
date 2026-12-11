import { useMovies } from "../contexts/moviesContext";
import Movie from "./Movie";

const Movies = () => {
  const { movies, status } = useMovies();

  if (status === "loading") return <div>Loading...</div>;
  if (status === "error") {
    return <div className="alert alert-danger">Couldn&apos;t load movies. Please try again later.</div>;
  }

  return (
    <div className="d-flex flex-wrap justify-content-between gap-5">
      {movies.map((movie) => (
        <Movie key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default Movies;
