import { useParams } from "react-router-dom";
import { useMovies } from "../contexts/moviesContext";
import { posterUrl } from "../api/tmdb";
import star from "../assets/star.svg";
import "../styles/details.css";
import NotFound from "./NotFound";

const Details = () => {
  const { id } = useParams();
  const { movies, genres, status } = useMovies();
  const movie = movies.find((m) => String(m.id) === id);

  if (!movie) {
    // Movies the user added are available even while the API is loading.
    if (status === "loading") return <div>Loading...</div>;
    return <NotFound />;
  }

  const movieGenres = genres.filter((genre) => movie.genre_ids.includes(genre.id));

  return (
    <div className="d-flex col-12 flex-wrap gap-5">
      <div className="col-lg-4">
        <img src={posterUrl(movie)} alt={`${movie.title} poster`} className="poster-image img-fluid" />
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
          {movieGenres.map((genre) => (
            <span key={genre.id} className="me-2 btn btn-outline-secondary genre">
              {genre.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Details;
