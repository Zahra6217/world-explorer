export default function AboutPage() {
  return (
    <main className="container">
      <h1 className="title">About World Explorer</h1>

      <div className="details">
        <p>
          World Explorer is a Next.js project that allows users to
          explore countries around the world using real API data.
        </p>

        <br />

        <h2>Features</h2>

        <p>🌍 Browse countries</p>
        <p>🔍 Search countries by name</p>
        <p>🗺️ View country details</p>
        <p>⭐ Save favorite countries</p>
        <p>🌙 Dark mode</p>
        <p>📊 Sort by population</p>

        <br />

        <h2>API Used</h2>

        <p>REST Countries API</p>

        <br />

        <h2>Next.js Topics Practiced</h2>

        <p>✅ App Router</p>
        <p>✅ File-based Routing</p>
        <p>✅ Shared Layouts</p>
        <p>✅ Dynamic Routes</p>
        <p>✅ Server Components</p>
        <p>✅ Client Components</p>
        <p>✅ Data Fetching</p>
        <p>✅ Caching</p>
      </div>
    </main>
  );
}