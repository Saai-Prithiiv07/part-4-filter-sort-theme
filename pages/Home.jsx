import { useState } from "react";
import FilterBar from "../Components/FilterBar";
import CountryCard from "../Components/CountryCard";

function Home({ countries, loading, error }) {
  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("");
  const [search, setSearch] = useState("");

  const displayed = [...countries]
    .filter((c) => region === "All" || c.region === region)
    .filter((c) =>
      c.name.common.toLowerCase().includes(search.trim().toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.common.localeCompare(b.name.common);
      if (sortBy === "population") return b.population - a.population;
      return 0;
    });

  if (loading) {
    return (
      <main className="home">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Discovering nations...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="home">
        <div className="loading-container">
          <p className="error">Oops! {error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="home">
      <div className="home__controls">
        <div className="search-container">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input
            type="search"
            className="search-input"
            placeholder="Search for a country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search countries by name"
          />
        </div>
        <FilterBar
          region={region}
          onRegionChange={setRegion}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>

      <div className="countries-grid">
        {displayed.length > 0 ? (
          displayed.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))
        ) : (
          <div className="no-results">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem', opacity: 0.3 }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
            <p>No countries found matching your criteria.</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Home;