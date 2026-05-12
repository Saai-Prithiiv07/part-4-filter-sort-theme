function FilterBar({ region, onRegionChange, sortBy, onSortChange }) {
  return (
    <div className="filter-bar">
      {/* 2. region select — value={region}, onChange calls onRegionChange */}
      <select
        value={region}
        onChange={(e) => onRegionChange(e.target.value)}
        className="filter-bar__select"
        aria-label="Filter countries by region"
      >
        <option value="All">All Regions</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>

      {/* 3. sort select — value={sortBy}, onChange calls onSortChange */}
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="filter-bar__select"
        aria-label="Sort countries"
      >
        <option value="">Default</option>
        <option value="name">Name (A–Z)</option>
        <option value="population">Population (High–Low)</option>
      </select>
    </div>
  );
}

export default FilterBar;