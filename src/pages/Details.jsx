import { useParams } from "react-router-dom";
import { useMovies } from "../contexts/moviesContext";
import { useMovie } from "../hooks/useTmdb";
import MovieHero from "../components/details/MovieHero";
import CastList from "../components/details/CastList";
import Trailer from "../components/details/Trailer";
import Recommendations from "../components/details/Recommendations";
import "../styles/details.css";
import NotFound from "./NotFound";

// Movies the user added only exist in memory, so look them up locally.
// They have no cast, trailer or recommendations.
const CustomMovieDetails = ({ id }) => {
  const { customMovies, genres } = useMovies();
  const movie = customMovies.find((m) => m.id === id);
  if (!movie) return <NotFound />;
  return <MovieHero movie={movie} genres={genres.filter((g) => movie.genre_ids.includes(g.id))} />;
};

// TMDB movies are fetched by id, so details work after a refresh or from a shared link.
const TmdbMovieDetails = ({ id }) => {
  const result = useMovie(id);
  if (result.status === "loading") return <div>Loading...</div>;
  if (result.status === "error") {
    if (result.error.status === 404) return <NotFound />;
    return <div className="alert alert-danger">Couldn&apos;t load this movie. Please try again later.</div>;
  }

  const movie = result.data;
  const directors = movie.credits.crew.filter((p) => p.job === "Director").map((p) => p.name);

  return (
    <>
      <MovieHero movie={movie} genres={movie.genres} directors={directors} />
      <CastList cast={movie.credits.cast} />
      <Trailer videos={movie.videos.results} />
      <Recommendations movies={movie.recommendations.results} />
    </>
  );
};

const Details = () => {
  const { id } = useParams();
  return id.startsWith("custom-") ? <CustomMovieDetails id={id} /> : <TmdbMovieDetails id={id} />;
};

export default Details;
