// Prefer an official YouTube trailer, then any YouTube trailer.
function pickTrailer(videos = []) {
  const trailers = videos.filter((v) => v.site === "YouTube" && v.type === "Trailer");
  return trailers.find((v) => v.official) ?? trailers[0] ?? null;
}

const Trailer = ({ videos }) => {
  const trailer = pickTrailer(videos);
  if (!trailer) return null;

  return (
    <section className="mb-5">
      <h2 className="h3 mb-3">Trailer</h2>
      <div className="ratio ratio-16x9 trailer rounded-3 overflow-hidden">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
          title={trailer.name}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
};

export default Trailer;
