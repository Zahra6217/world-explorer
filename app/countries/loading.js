export default function Loading() {
  return (
    <main>
      <h1 className="title">🌍 Loading Countries...</h1>

      <div className="grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-image"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text"></div>
          </div>
        ))}
      </div>
    </main>
  );
}