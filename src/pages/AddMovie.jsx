import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMovies } from "../contexts/moviesContext";

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

const AddMovie = () => {
  const { addMovie, genres } = useMovies();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSubmitting(true);
    try {
      const id = addMovie({
        title: form.get("title"),
        release_date: form.get("releaseDate"),
        vote_average: Number(form.get("rating")),
        overview: form.get("overview"),
        genre_ids: form.getAll("genres").map(Number),
        customImage: await readAsDataURL(form.get("image")),
      });
      navigate(`/details/${id}`);
    } catch {
      setSubmitting(false);
      alert("Couldn't read the poster image. Please try another file.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">Movie Title</label>
        <input type="text" className="form-control" id="title" name="title" required />
      </div>
      <div className="mb-3">
        <label htmlFor="releaseDate" className="form-label">Release Date</label>
        <input type="date" className="form-control" id="releaseDate" name="releaseDate" required />
      </div>
      <div className="mb-3">
        <label htmlFor="rating" className="form-label">Rating (0–10)</label>
        <input type="number" className="form-control" id="rating" name="rating" min="0" max="10" step="0.1" required />
      </div>
      <fieldset className="d-flex flex-wrap mb-3 col-12">
        <legend className="form-label fs-6">Genres</legend>
        {genres.map((genre) => (
          <div key={genre.id} className="form-check form-check-inline col-1">
            <input className="form-check-input" type="checkbox" id={`genre-${genre.id}`} name="genres" value={genre.id} />
            <label className="form-check-label" htmlFor={`genre-${genre.id}`}>{genre.name}</label>
          </div>
        ))}
      </fieldset>
      <div className="mb-3">
        <label htmlFor="overview" className="form-label">Overview</label>
        <textarea className="form-control" id="overview" name="overview" style={{ height: "150px" }} required />
      </div>
      <div className="mb-3">
        <label htmlFor="image" className="form-label">Movie Poster</label>
        <input type="file" accept="image/*" className="form-control" id="image" name="image" required />
      </div>
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? "Adding..." : "Add Movie"}
      </button>
    </form>
  );
};

export default AddMovie;
