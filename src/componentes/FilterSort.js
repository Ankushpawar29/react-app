import React from 'react';

function FilterSort({ filter, setFilter, sort, setSort }) {
  return (
    <div className="filter-sort">
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All Tasks</option>
        <option value="completed">Completed</option>
        <option value="active">Active</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="a-z">A-Z</option>
      </select>
    </div>
  );
}

export default FilterSort;