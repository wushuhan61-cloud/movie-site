"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import movies from "../movies.json";

function RatingBadge({ rating }) {
  const cls = rating >= 9.0 ? "rating-high" : rating >= 8.5 ? "rating-mid" : "rating-low";
  return <span className={`rating-badge ${cls}`}>★ {rating}</span>;
}

export default function HomePage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return movies.movies;
    const q = query.trim().toLowerCase();
    return movies.movies.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.director.name.toLowerCase().includes(q) ||
        m.genre.some((g) => g.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <>
      <header>
        <div className="container">
          <Link href="/" className="logo">
            经典<span>电影</span>
          </Link>
          <div className="search-bar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--text-secondary)", flexShrink: 0 }}>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="搜索片名、导演、类型…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </header>
      <main className="container">
        <div className="movie-count">
          共 {filtered.length} 部影片
        </div>
        <div className="movie-grid">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>未找到匹配的影片</p>
            </div>
          ) : (
            filtered.map((movie, i) => (
              <Link key={i} href={`/movies/${encodeURIComponent(movie.title)}`}>
                <div className="movie-card">
                  <div className="movie-title">{movie.title}</div>
                  <div className="movie-meta">
                    <RatingBadge rating={movie.rating} />
                    <span className="year-tag">{movie.year}</span>
                  </div>
                  <div className="genre-tags">
                    {movie.genre.map((g) => (
                      <span key={g} className="genre-tag">{g}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </main>
    </>
  );
}
