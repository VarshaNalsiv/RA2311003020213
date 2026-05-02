import React from "react";
import Log from "../../../logging_middleware/logger";

function Pagination({ currentPage, totalPages, onPageChange, total, showing }) {
  if (totalPages <= 1) return null;

  const handlePage = (p) => {
    if (p < 1 || p > totalPages || p === currentPage) return;
    Log("frontend", "info", "component", `Pagination: navigating to page ${p}`);
    onPageChange(p);
  };

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination" role="navigation" aria-label="Notification pages">
      <span className="pagination-info">
        Showing {showing} of {total}
      </span>
      <div className="pagination-controls">
        <button
          className="page-btn"
          onClick={() => handlePage(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          ‹
        </button>
        {pages.map((p) => (
          <button
            key={p}
            className={`page-btn ${p === currentPage ? "active" : ""}`}
            onClick={() => handlePage(p)}
            aria-label={`Page ${p}`}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </button>
        ))}
        <button
          className="page-btn"
          onClick={() => handlePage(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default Pagination;
