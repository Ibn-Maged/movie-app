import { Link, useSearchParams } from "react-router-dom";

// Page numbers to show: first, last, and a window around the current page,
// with "…" where pages are skipped. e.g. 1 … 4 5 [6] 7 8 … 500
function pageItems(page, totalPages, spread = 2) {
  const pages = new Set([1, totalPages]);
  for (let p = page - spread; p <= page + spread; p++) {
    if (p >= 1 && p <= totalPages) pages.add(p);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  const items = [];
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1];
    if (p - prev === 2) items.push(p - 1); // Show a single skipped page instead of "…"
    else if (p - prev > 2) items.push(`gap-${p}`);
    items.push(p);
  });
  return items;
}

const PageLink = ({ page, disabled, active, label, children }) => {
  // Keep the other params (search, genre) and only change the page.
  const [searchParams] = useSearchParams();
  const params = new URLSearchParams(searchParams);
  params.set("page", page);

  return (
    <li className={`page-item${disabled ? " disabled" : ""}${active ? " active" : ""}`}>
      {disabled || active ? (
        <span className="page-link" aria-current={active ? "page" : undefined}>{children}</span>
      ) : (
        <Link className="page-link" to={{ search: `?${params}` }} aria-label={label}>
          {children}
        </Link>
      )}
    </li>
  );
};

const Pagination = ({ page, totalPages }) => {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Movie pages" className="my-5">
      <ul className="pagination justify-content-center flex-wrap">
        <PageLink page={page - 1} disabled={page <= 1} label="Previous page">
          &laquo;
        </PageLink>
        {pageItems(page, totalPages).map((item) =>
          typeof item === "string" ? (
            <li key={item} className="page-item disabled">
              <span className="page-link">&hellip;</span>
            </li>
          ) : (
            <PageLink key={item} page={item} active={item === page} label={`Page ${item}`}>
              {item}
            </PageLink>
          )
        )}
        <PageLink page={page + 1} disabled={page >= totalPages} label="Next page">
          &raquo;
        </PageLink>
      </ul>
    </nav>
  );
};

export default Pagination;
