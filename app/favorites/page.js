"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function FavoritesPage() {

  const [favorites, setFavorites] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);

    const fetchCountries = async () => {
      if (favs.length === 0) return;

      const res = await fetch(
        `https://restcountries.com/v3.1/alpha?codes=${favs.join(",")}`
      );

      const data = await res.json();
      setCountries(data);
    };

    fetchCountries();
  }, []);

  return (
    <main>
      <h1 className="title">⭐ Favorite Countries</h1>

      {countries.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No Favorites Yet 
        </p>
      ) : (
        <div className="grid">
          {countries.map((country) => (
            <div key={country.cca3} className="card">

              <img
                src={country.flags.png}
                alt={country.name.common}
              />

              <h2>{country.name.common}</h2>

              <p>{country.region}</p>

              <Link
                href={`/countries/${country.cca3}`}
                className="btn"
              >
                View Details
              </Link>

            </div>
          ))}
        </div>
      )}

    </main>
  );
}