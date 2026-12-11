import { useParams } from "react-router-dom";
import { useMovies } from "../contexts/moviesContext";
import { useMovie } from "../hooks/useTmdb";
import Poster from "../components/Poster";
import star from "../assets/star.svg";
import "../styles/details.css";
import NotFound from "./NotFound";

const MovieDetails = ({ movie, genres }) => (
  <div className="d-flex col-12 flex-wrap gap-5">
    <div className="col-lg-4">
      <Poster movie={movie} className="poster-image img-fluid" />
    </div>
    <div className="d-flex flex-column col-lg-7">
      <div className="d-flex justify-content-between align-items-center">
        <h1>{movie.title}</h1>
        <div className="secondary-text">
          <img src={star} alt="Rating" className="star-icon" />
          {movie.vote_average.toFixed(1)} / 10
        </div>
      </div>
      <div className="secondary-text mb-5">{movie.release_date}</div>
      <p className="overview-text">{movie.overview}</p>
      <div className="d-flex flex-wrap gap-2">
        {genres.map((genre) => (
          <span key={genre.id} className="me-2 btn btn-outline-secondary genre">
            {genre.name}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// Movies the user added only exist in memory, so look them up locally.
const CustomMovieDetails = ({ id }) => {
  const { customMovies, genres } = useMovies();
  const movie = customMovies.find((m) => m.id === id);
  if (!movie) return <NotFound />;
  return <MovieDetails movie={movie} genres={genres.filter((g) => movie.genre_ids.includes(g.id))} />;
};

// TMDB movies are fetched by id, so details work after a refresh or from a shared link.
const TmdbMovieDetails = ({ id }) => {
  const result = useMovie(id);
  if (result.status === "loading") return <div>Loading...</div>;
  if (result.status === "error") {
    if (result.error.status === 404) return <NotFound />;
    return <div className="alert alert-danger">Couldn&apos;t load this movie. Please try again later.</div>;
  }
  return <MovieDetails movie={result.data} genres={result.data.genres} />;
};

const Details = () => {
  const { id } = useParams();
  return id.startsWith("custom-") ? <CustomMovieDetails id={id} /> : <TmdbMovieDetails id={id} />;
};

export default Details;
