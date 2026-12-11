import Movie from "./Movie";

const Movies = ({ movies }) => {
  return (
    <div className="d-flex flex-wrap justify-content-between gap-5">
      {movies.map((movie) => (
        <Movie key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default Movies;
