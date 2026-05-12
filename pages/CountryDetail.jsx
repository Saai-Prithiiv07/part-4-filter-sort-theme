import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";

function CountryDetail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://restcountries.com/v3.1/alpha/${code}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Country not found");
        return res.json();
      })
      .then((data) => {
        setCountry(data[0]);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [code]);

  if (loading) {
    return (
      <div className="country-detail">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Gathering intelligence...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="country-detail">
        <button className="back-btn" onClick={() => navigate("/")}>
          &larr; Return Home
        </button>
        <div className="loading-container">
          <p className="error">{error}</p>
        </div>
      </div>
    );
  }

  if (!country) return null;

  return (
    <div className="country-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        Back
      </button>

      <div className="country-detail__content">
        <img
          src={country.flags.svg}
          alt={country.name.common}
          className="country-detail__flag"
        />
        <div className="country-detail__info">
          <h2>{country.name.common}</h2>
          <div className="country-detail__grid">
            <div>
              <p><strong>Native Name:</strong> {Object.values(country.name.nativeName || {})[0]?.common || country.name.common}</p>
              <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
              <p><strong>Region:</strong> {country.region}</p>
              <p><strong>Sub Region:</strong> {country.subregion || "N/A"}</p>
              <p><strong>Capital:</strong> {country.capital?.[0] || "N/A"}</p>
            </div>
            <div>
              <p><strong>Top Level Domain:</strong> {country.tld?.[0] || "N/A"}</p>
              <p><strong>Currencies:</strong> {Object.values(country.currencies || {}).map(c => c.name).join(", ") || "N/A"}</p>
              <p><strong>Languages:</strong> {Object.values(country.languages || {}).join(", ") || "N/A"}</p>
            </div>
          </div>
          {country.borders && (
            <div className="country-detail__borders">
              <strong>Border Countries:</strong>
              {country.borders.map(border => (
                <Link key={border} to={`/country/${border}`} className="border-badge">
                  {border}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryDetail;
