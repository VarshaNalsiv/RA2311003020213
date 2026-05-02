import React from "react";
import Log from "../../../logging_middleware/logger";

const TYPES = ["ALL", "Placement", "Result", "Event"];

function FilterBar({ activeFilter, onFilterChange, counts }) {
  const handleClick = (type) => {
    Log("frontend", "info", "component", `FilterBar: user selected filter "${type}"`);
    onFilterChange(type);
  };

  return (
    <div className="filter-bar" role="group" aria-label="Filter notifications by type">
      {TYPES.map((type) => (
        <button
          key={type}
          className={`filter-btn ${activeFilter === type ? "active" : ""} filter-${type.toLowerCase()}`}
          onClick={() => handleClick(type)}
          aria-pressed={activeFilter === type}
        >
          {type}
          {counts && counts[type] !== undefined && (
            <span className="filter-count">{counts[type]}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
