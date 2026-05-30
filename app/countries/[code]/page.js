export default async function CountryDetailsPage({ params }) {

  const { code } = await params;

  console.log("CODE:", code);

  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${code}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return (
      <main>
        <h1>Country not found (API error)</h1>
      </main>
    );
  }

  const data = await res.json();
  const country = data?.[0];

  if (!country) {
    return (
      <main>
        <h1>Country not found</h1>
      </main>
    );
  }

  return (
    <main className="details">

      <img
        src={country.flags?.png}
        alt={country.name?.common}
        className="details-flag"
      />

      <h1>{country.name?.common}</h1>

      <p><strong>Official Name:</strong> {country.name?.official}</p>
      <p><strong>Capital:</strong> {country.capital?.[0] || "N/A"}</p>
      <p><strong>Region:</strong> {country.region || "N/A"}</p>
      <p><strong>Subregion:</strong> {country.subregion || "N/A"}</p>

      <p>
        <strong>Population:</strong>{" "}
        {country.population?.toLocaleString() || "N/A"}
      </p>

      <p>
        <strong>Languages:</strong>{" "}
        {country.languages
          ? Object.values(country.languages).join(", ")
          : "N/A"}
      </p>

      <p>
        <strong>Currencies:</strong>{" "}
        {country.currencies
          ? Object.values(country.currencies)
              .map(c => c.name)
              .join(", ")
          : "N/A"}
      </p>

      <p>
        <strong>Time Zones:</strong>{" "}
        {country.timezones?.join(", ") || "N/A"}
      </p>

      <a
        href={country.maps?.googleMaps}
        target="_blank"
        className="btn"
      >
        View on Google Maps
      </a>

    </main>
  );
}

export async function generateMetadata({ params }) {
  const { code } = await params;

  return {
    title: `Country ${code}`,
  };
}