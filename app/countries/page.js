import CountryCard from "../../components/CountryCard";

export default async function CountriesPage() {

  // This page can be statically rendered and cached.

  const res = await fetch(
  "https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3",
  {
    cache: "force-cache",
  }
);

const countries = await res.json();
  console.log(countries);
  
  return (
    <main>
      <h1 className="title">
        🌍 Explore Countries
      </h1>

      <div className="grid">
        {countries.slice(0, 20).map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </main>
  );
}