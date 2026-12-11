import { imageUrl } from "../../api/tmdb";

const MAX_CAST = 20;

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

const CastList = ({ cast }) => {
  if (!cast?.length) return null;

  return (
    <section className="mb-5">
      <h2 className="h3 mb-3">Cast</h2>
      <ul className="scroll-row list-unstyled">
        {cast.slice(0, MAX_CAST).map((person) => {
          const photo = imageUrl(person.profile_path, "w185");
          return (
            <li key={person.credit_id} className="cast-member">
              {photo ? (
                <img src={photo} alt={person.name} className="cast-photo" loading="lazy" />
              ) : (
                <div className="cast-photo cast-photo-placeholder" aria-hidden="true">
                  {initials(person.name)}
                </div>
              )}
              <div className="fw-semibold mt-2">{person.name}</div>
              {person.character && <div className="small text-secondary">{person.character}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default CastList;
