import CountrySearch from "../../components/CountrySearch";

export default async function SearchPage() {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3",
    {
      cache: "force-cache",
    }
  );

  const countries = await res.json();

  return (
    <main>
      <h1 className="title">🔍 Search Countries</h1>

      <CountrySearch countries={countries} />
    </main>
  );
}   