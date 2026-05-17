import { useState } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "Movies", "Series", "Trending", "Favorites", "Contact"];

const NOW_SHOWING = [
  { id: 1, title: "Inception",   img: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg" },
  { id: 2, title: "Interstellar",img: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { id: 3, title: "Dune",        img: "https://image.tmdb.org/t/p/w500/d5NXSklpcuveUstzUcjvHmLsxk4.jpg" },
];

const TOP_RATED = [
  { id: 5,  title: "The Godfather",    img: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLLeWorkteyy.jpg" },
  { id: 6,  title: "The Dark Knight",  img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 7,  title: "Oppenheimer",      img: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
  { id: 8,  title: "Avengers: Endgame",img: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
];

const COMING_SOON = [
  { id: 10, title: "Avatar 3",          img: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg" },
  { id: 9,  title: "Top Gun: Maverick", img: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDabo8DioxebFK0.jpg" },
  { id: 12, title: "Spider-Man: NWH",   img: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
  { id: 11, title: "Titanic",           img: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" },
];

const HERO_IMG = "https://image.tmdb.org/t/p/original/aosm8NMQ3UyoBVpSxyimorCQykC.jpg";

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function Navbar({ activeLink, onLinkClick }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.navInner}>
        <span style={styles.logo}>🎬 UKH Cine</span>
        <div style={styles.navLinks}>
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => onLinkClick(link)}
              style={{
                ...styles.navBtn,
                ...(activeLink === link ? styles.navBtnActive : {}),
              }}
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function MovieCard({ movie, size = "md" }) {
  const height = size === "lg" ? "260px" : "200px";
  return (
    <div style={styles.card}>
      <img
        src={movie.img}
        alt={movie.title}
        style={{ ...styles.cardImg, height }}
        onError={(e) => {
          e.target.src = `https://placehold.co/300x200/1a1a2e/f5c518?text=${encodeURIComponent(movie.title)}`;
        }}
      />
      <h6 style={styles.cardTitle}>{movie.title}</h6>
    </div>
  );
}

function SectionTitle({ children }) {
  return <h5 style={styles.sectionTitle}>{children}</h5>;
}

function MovieGrid({ movies, cols = 3 }) {
  return (
    <div
      style={{
        ...styles.grid,
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
      }}
    >
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

function HeroBanner() {
  return (
    <div style={styles.hero}>
      <img src={HERO_IMG} alt="Featured movie" style={styles.heroImg} />
      <div style={styles.heroOverlay}>
        <h2 style={styles.heroText}>Now in Theatres</h2>
        <button style={styles.heroBtn}>▶ Watch Trailer</button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <small style={{ color: "#888" }}>© 2026 UKH Cine — All rights reserved</small>
    </footer>
  );
}

// ─── APP (ROOT COMPONENT) ────────────────────────────────────────────────────

export default function App() {
  const [activeLink, setActiveLink] = useState("Home");

  return (
    <div style={styles.page}>
      <Navbar activeLink={activeLink} onLinkClick={setActiveLink} />

      <main style={styles.main}>
        {/* Now Showing */}
        <SectionTitle>Now Showing</SectionTitle>
        <MovieGrid movies={NOW_SHOWING} cols={3} />

        {/* Hero Banner */}
        <HeroBanner />

        {/* Top Rated */}
        <SectionTitle>Top Rated</SectionTitle>
        <MovieGrid movies={TOP_RATED} cols={4} />

        {/* Coming Soon */}
        <SectionTitle>Coming Soon</SectionTitle>
        <MovieGrid movies={COMING_SOON} cols={4} />
      </main>

      <Footer />
    </div>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────

const styles = {
  page: {
    fontFamily: "'Segoe UI', sans-serif",
    background: "#0f0f13",
    minHeight: "100vh",
    color: "#e8e8e8",
  },
  nav: {
    background: "#15151e",
    borderBottom: "1px solid #2a2a3a",
    padding: "14px 0",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navInner: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#f5c518",
    letterSpacing: "-0.5px",
  },
  navLinks: {
    display: "flex",
    gap: "8px",
  },
  navBtn: {
    background: "transparent",
    border: "1px solid #2a2a3a",
    color: "#aaa",
    borderRadius: "6px",
    padding: "6px 14px",
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  navBtnActive: {
    background: "#f5c518",
    color: "#0f0f13",
    border: "1px solid #f5c518",
    fontWeight: "600",
  },
  main: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "40px 24px",
  },
  sectionTitle: {
    textTransform: "uppercase",
    color: "#666",
    fontSize: "12px",
    fontWeight: "600",
    letterSpacing: "2px",
    marginBottom: "20px",
    marginTop: "48px",
  },
  grid: {
    display: "grid",
    gap: "20px",
  },
  card: {
    display: "flex",
    flexDirection: "column",
  },
  cardImg: {
    width: "100%",
    objectFit: "cover",
    borderRadius: "10px",
    display: "block",
  },
  cardTitle: {
    marginTop: "10px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#e8e8e8",
  },
  hero: {
    position: "relative",
    marginTop: "40px",
    borderRadius: "14px",
    overflow: "hidden",
  },
  heroImg: {
    width: "100%",
    height: "340px",
    objectFit: "cover",
    display: "block",
  },
  heroOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to right, rgba(0,0,0,0.75) 0%, transparent 60%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "40px",
  },
  heroText: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "16px",
  },
  heroBtn: {
    background: "#f5c518",
    color: "#0f0f13",
    border: "none",
    borderRadius: "8px",
    padding: "10px 22px",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    width: "fit-content",
  },
  footer: {
    borderTop: "1px solid #1e1e2a",
    textAlign: "center",
    padding: "20px",
    marginTop: "60px",
  },
};
