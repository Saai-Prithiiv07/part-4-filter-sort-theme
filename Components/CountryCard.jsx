import { Link } from "react-router-dom";

function CountryCard({ country }) {
  return (
    <Link className="country-card" to={`/country/${country.cca3}`}>
      <img
        src={country.flags.svg}
        alt={`${country.name.common} flag`}
        className="country-card__flag"
      />
      <div className="country-card__body">
        <h3 className="country-card__name">{country.name.common}</h3>
        <p className="country-card__info">
          <strong>Population:</strong> {country.population.toLocaleString()}
        </p>
        <p className="country-card__info">
          <strong>Region:</strong> {country.region}
        </p>
        <p className="country-card__info">
          <strong>Capital:</strong> {country.capital?.[0] || "N/A"}
        </p>
      </div>
    </Link>
  );
}

export default CountryCard;
