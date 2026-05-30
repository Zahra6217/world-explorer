"use client";

import { useState } from "react";
import CountryCard from "./CountryCard";

export default function CountrySearch({ countries }) {

  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [sort, setSort] = useState("");

  let filtered = countries
    .filter(c =>
      c.name.common.toLowerCase().includes(query.toLowerCase())
    )
    .filter(c =>
      region === "All" ? true : c.region === region
    );

  if (sort === "asc") {
    filtered = [...filtered].sort((a, b) => a.population - b.population);
  }

  if (sort === "desc") {
    filtered = [...filtered].sort((a, b) => b.population - a.population);
  }

  return (
    <div>

      {/* 🔍 Search */}
      <input
        className="search-input"
        placeholder="Search country..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* 🌍 Region */}
      <select
        className="search-input"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
      >
        <option value="All">All Regions</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Oceania">Oceania</option>
      </select>

      {/* 📊 Sort */}
      <select
        className="search-input"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">No Sort</option>
        <option value="asc">Population ↑</option>
        <option value="desc">Population ↓</option>
      </select>

      {/* Results */}
      <div className="grid">

        {filtered.length > 0 ? (
          filtered.map(country => (
            <CountryCard
              key={country.cca3}
              country={country}
            />
          ))
        ) : (
          <p style={{ textAlign: "center" }}>
            No countries found 😢
          </p>
        )}

      </div>

    </div>
  );
}