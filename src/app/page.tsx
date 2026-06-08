import NewsFeed from "../components/NewsFeed";

export default function Home() {
  return (
    <main style={{ padding: "var(--space-2xl) 0" }}>
      <div className="container">
        <h1 style={{ fontSize: "3rem", marginBottom: "var(--space-sm)", fontWeight: 800, letterSpacing: "-1px" }}>
          Khám phá <span style={{ color: "var(--accent-primary)" }}>Công nghệ</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", marginBottom: "var(--space-xl)" }}>
          Cập nhật những tin tức mới nhất về thế giới công nghệ, AI, thiết bị di động và hơn thế nữa.
        </p>
        
        <NewsFeed />
      </div>
    </main>
  );
}
