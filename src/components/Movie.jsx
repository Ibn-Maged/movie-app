import { Link } from "react-router-dom";
import { posterUrl } from "../api/tmdb";
import "../styles/movie.css";

const Movie = ({ movie }) => {
  return (
    <Link to={`/details/${movie.id}`} className="card movie-card col-3" style={{ width: "18rem" }}>
      <img src={posterUrl(movie)} className="card-img-top" alt={`${movie.title} poster`} />
      <div className="card-body">
        <h5 className="card-title">{movie.title}</h5>
      </div>
    </Link>
  );
};

export default Movie;
