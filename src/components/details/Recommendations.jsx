import Movie from "../Movie";

const MAX_RECOMMENDATIONS = 12;

const Recommendations = ({ movies }) => {
  if (!movies?.length) return null;

  return (
    <section className="mb-5">
      <h2 className="h3 mb-3">More Like This</h2>
      <div className="scroll-row">
        {movies.slice(0, MAX_RECOMMENDATIONS).map((movie) => (
          <Movie key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default Recommendations;
