import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, total, perPage, onChange }) {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;

  const getPages = () => {
    const arr = [];
    const delta = 1;
    const left  = Math.max(2, page - delta);
    const right = Math.min(pages - 1, page + delta);
    arr.push(1);
    if (left > 2) arr.push("...");
    for (let i = left; i <= right; i++) arr.push(i);
    if (right < pages - 1) arr.push("...");
    if (pages > 1) arr.push(pages);
    return arr;
  };

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onChange(page - 1)} disabled={page === 1}>
        <ChevronLeft size={15}/>
      </button>
      {getPages().map((p, i) =>
        p === "..." ? (
          <span key={`e${i}`} style={{ color:"var(--ink-muted)", fontSize:13, padding:"0 4px" }}>…</span>
        ) : (
          <button key={p} className={`page-btn ${p === page ? "active" : ""}`} onClick={() => onChange(p)}>{p}</button>
        )
      )}
      <button className="page-btn" onClick={() => onChange(page + 1)} disabled={page === pages}>
        <ChevronRight size={15}/>
      </button>
    </div>
  );
}
