import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ textAlign: "center", padding: "50px" }}>
      <h1>404</h1>
      <h2>Country Not Found</h2>

      <Link href="/" className="btn">
        Go Home
      </Link>
    </main>
  );
}