export default function Navbar({ dark, setDark }) {
  return (
    <nav className="navbar">

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/countries">Countries</a>
        <a href="/search">Search</a>
        <a href="/favorites">Favorites</a>
        <a href="/about">About</a>
      </div>

      <button
        onClick={() => setDark(!dark)}
        className="dark-btn"
      >
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

    </nav>
  );
}