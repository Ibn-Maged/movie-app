import { Link } from "react-router-dom";
import Poster from "./Poster";
import "../styles/movie.css";

const Movie = ({ movie }) => {
  return (
    <Link to={`/details/${movie.id}`} className="card movie-card col-3" style={{ width: "18rem" }}>
      <Poster movie={movie} className="card-img-top" />
      <div className="card-body">
        <h5 className="card-title">{movie.title}</h5>
      </div>
    </Link>
  );
};

export default Movie;
