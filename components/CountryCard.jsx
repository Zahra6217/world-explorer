"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CountryCard({ country }) {

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorite(favs.includes(country.cca3));
  }, [country.cca3]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];

    let updated;

    if (favs.includes(country.cca3)) {
      updated = favs.filter(code => code !== country.cca3);
      setIsFavorite(false);
    } else {
      updated = [...favs, country.cca3];
      setIsFavorite(true);
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="card">

      <img
        src={country.flags?.png}
        alt={country.name?.common}
      />

      <h2>{country.name?.common}</h2>

      <p>🏛 Capital: {country.capital?.[0] || "N/A"}</p>
      <p>🌍 Region: {country.region}</p>
      <p>👥 Population: {country.population?.toLocaleString()}</p>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>

        <button onClick={toggleFavorite} className="fav-btn">
          {isFavorite ? "❤️ Saved" : "🤍 Save"}
        </button>

        <Link href={`/countries/${country.cca3}`} className="btn">
          View
        </Link>

      </div>

    </div>
  );
}