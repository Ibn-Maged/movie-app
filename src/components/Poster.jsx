import { posterUrl } from "../api/tmdb";

// Movie poster, or a grey placeholder when TMDB has no image for the movie.
const Poster = ({ movie, className = "" }) => {
  const url = posterUrl(movie);
  if (url) return <img src={url} className={className} alt={`${movie.title} poster`} />;
  return (
    <div
      className={`${className} bg-secondary-subtle text-secondary d-flex align-items-center justify-content-center`}
      style={{ aspectRatio: "2 / 3" }}
    >
      No poster
    </div>
  );
};

export default Poster;
