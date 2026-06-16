import Link from "next/link";
import { notFound } from "next/navigation";
import movies from "../../../movies.json";

export async function generateStaticParams() {
  return movies.movies.map((m) => ({
    id: encodeURIComponent(m.title),
  }));
}

export default async function MoviePage({ params }) {
  const { id } = await params;
  const title = decodeURIComponent(id);
  const movie = movies.movies.find((m) => m.title === title);

  if (!movie) notFound();

  const ratingCls =
    movie.rating >= 9.0 ? "rating-high" : movie.rating >= 8.5 ? "rating-mid" : "rating-low";

  return (
    <>
      <header>
        <div className="container">
          <Link href="/" className="logo">
            经典<span>电影</span>
          </Link>
        </div>
      </header>
      <main className="container">
        <Link href="/" className="detail-back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          返回列表
        </Link>
        <div className="detail-header">
          <div className="detail-info">
            <h1 className="detail-title">{movie.title}</h1>
            <div className="detail-meta">
              <span className={`rating-badge ${ratingCls}`}>★ {movie.rating}</span>
              <span className="year-tag">{movie.year}</span>
              {movie.genre.map((g) => (
                <span key={g} className="genre-tag">{g}</span>
              ))}
            </div>
            <p className="detail-director">
              <strong>{movie.director.name}</strong>
              <span style={{ color: "var(--text-secondary)" }}>（{movie.director.region}）</span>
            </p>
            <p className="detail-summary">{movie.summary}</p>
          </div>
          <dl className="detail-sidebar">
            <dt>导演</dt>
            <dd>{movie.director.name}</dd>
            <dt>导演地区</dt>
            <dd>{movie.director.region}</dd>
            <dt>年份</dt>
            <dd>{movie.year}</dd>
            <dt>类型</dt>
            <dd>{movie.genre.join(" / ")}</dd>
            <dt>片长</dt>
            <dd>{movie.duration} 分钟</dd>
            <dt>制片地区</dt>
            <dd>{movie.region.join(" / ")}</dd>
          </dl>
        </div>
      </main>
    </>
  );
}
