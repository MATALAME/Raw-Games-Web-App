import React, { useEffect, useState } from 'react';
import { BrowserRouter, HashRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { GameProvider, useGameContext } from './Games/GameContext';
import shooterImage from './Images/Shooter.jpg';
import racingImage from './Images/Racing.jpg';
import fightingImage from './Images/Fight.jpg';
import mmorpgImage from './Images/MMORPG.jpg';
import './App.css';

const heroImage = `${process.env.PUBLIC_URL}/battlefield-4-special-forces-us-army-soldiers-equipment-soldiers.jpg`;
const genres = [
  { name: 'Shooter', image: shooterImage, label: 'LOCK & LOAD' },
  { name: 'Racing', image: racingImage, label: 'FULL THROTTLE' },
  { name: 'Fighting', image: fightingImage, label: 'ENTER THE ARENA' },
  { name: 'MMORPG', image: mmorpgImage, label: 'NEW WORLDS AWAIT' },
];

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Raw Games home">
          <span className="brand-mark">R.</span>
          <span className="brand-name">RAW<span>GAMES</span><small>YOUR NEXT OBSESSION</small></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Discover</NavLink>
          <NavLink to="/games">All games</NavLink>
          <Link to="/#genres">Genres</Link>
        </nav>
        <Link className="header-cta" to="/games">EXPLORE GAMES</Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div><Link className="footer-brand" to="/">RAW<span>GAMES</span><b>.</b></Link><p>For the love of the game.</p></div>
        <p>YOUR NEXT ADVENTURE STARTS HERE <span>✳</span></p>
        <Link to="/games">EXPLORE THE CATALOG</Link>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} RAW GAMES</span><span>MADE FOR PLAYERS, BY PLAYERS.</span></div>
    </footer>
  );
}

function GameCard({ game, index }) {
  return (
    <Link to={`/game/${game.id}`} className="game-card">
      <div className="game-art">
        <img src={game.thumbnail} alt="" loading="lazy" />
        {index !== undefined && <span className="card-number">0{index + 1}</span>}
      </div>
      <div className="game-card-info">
        <div className="game-meta">{game.genre || 'GAME'} <span> / </span> {game.platform || 'PLATFORM UNKNOWN'}</div>
        <h3>{game.title}</h3>
        <span className="card-link">VIEW GAME</span>
      </div>
    </Link>
  );
}

function SectionHeading({ eyebrow, title, description, link, linkText }) {
  return (
    <div className="section-heading">
      <div><div className="eyebrow"><span /> {eyebrow}</div><h2>{title}<span className="accent">.</span></h2>{description && <p>{description}</p>}</div>
      {link && <Link className="text-link" to={link}>{linkText}</Link>}
    </div>
  );
}

function Home() {
  const { games } = useGameContext();
  return (
    <main>
      <section className="hero" style={{ '--hero-image': `url(${heroImage})` }}>
        <div className="hero-content">
          <div className="hero-kicker"><span className="live-dot" /> THE WORLD OF GAMING, UNLOCKED</div>
          <h1>FIND YOUR<br /><em>NEXT</em> GAME<span>.</span></h1>
          <p>New worlds. Legendary battles. Endless possibilities.<br />Your next great adventure starts right here.</p>
          <div className="hero-actions"><Link className="button-primary" to="/games">EXPLORE GAMES <span className="chevron" aria-hidden="true" /></Link><Link className="button-secondary" to="/#genres">BROWSE GENRES</Link></div>
        </div>
        <div className="hero-side"><span>01 / 04</span><div /><span>THE PLAYER'S<br />PLAYGROUND</span></div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <span className="chevron chevron-down" aria-hidden="true" /></span><span>DISCOVER YOUR NEXT FAVORITE</span></div>
      </section>

      <div className="ticker" aria-hidden="true"><div>PLAY MORE <span>✳</span> DISCOVER MORE <span>✳</span> GAME ON <span>✳</span> PLAY MORE <span>✳</span> DISCOVER MORE <span>✳</span> GAME ON <span>✳</span></div></div>

      <div className="content-wrap">
        <section className="content-section">
          <SectionHeading eyebrow="THE GOOD STUFF" title="PICK YOUR NEXT PLAY" description="A little something for every kind of player." link="/games" linkText="VIEW ALL GAMES" />
          <div className="game-grid featured-grid">{games.slice(0, 4).map((game, index) => <GameCard key={game.id} game={game} index={index} />)}</div>
        </section>

        <section className="content-section genre-section" id="genres">
          <SectionHeading eyebrow="FIND YOUR THING" title="PICK YOUR UNIVERSE" description="Whatever your style, there's a world waiting for you." link="/games" linkText="EXPLORE ALL GAMES" />
          <div className="genre-grid">
            {genres.map((genre, index) => <Link className="genre-card" key={genre.name} to={`/games?genre=${encodeURIComponent(genre.name)}`} style={{ backgroundImage: `linear-gradient(0deg, rgba(8,9,13,.95), rgba(8,9,13,.05)), url(${genre.image})` }}>
              <span className="genre-index">0{index + 1} / {genre.label}</span><div><h3>{genre.name}</h3></div>
            </Link>)}
          </div>
        </section>

        <section className="callout">
          <div><div className="eyebrow"><span /> NO LIMITS. JUST GAMES.</div><h2>GOOD GAMES.<br /><em>GREAT STORIES.</em></h2><p>From your next favorite to an old obsession, there’s always more to discover.</p><Link className="button-primary" to="/games">FIND YOUR GAME</Link></div>
          <div className="map-hud" aria-hidden="true">
            <div className="map-top"><span>WORLD MAP // 01</span><span>SCANNING AREA</span></div>
            <svg viewBox="0 0 420 230" fill="none">
              <path className="map-contour" d="M-20 177C37 165 49 121 99 128S159 204 208 173 253 75 311 79 370 135 445 94M-20 197C39 185 55 145 95 150s60 72 115 43 50-91 102-94 72 54 133 15M-20 154C20 144 47 102 101 106s68 74 105 44 43-96 106-93 72 53 130 14M19-15c12 50 56 48 73 73s-4 49-36 59M61-20c7 38 53 44 61 74s-12 42-32 48M370-15c-32 42-25 64 7 82s48 12 59 1M-10 42c47-5 72 12 87 30M246 238c-5-34 25-64 61-61s47 21 95 7" />
              <path className="map-route" d="M54 162L116 135 171 157 226 92 294 110 359 57" />
              <circle className="map-node" cx="54" cy="162" r="5" /><circle className="map-node" cx="116" cy="135" r="5" /><circle className="map-node" cx="171" cy="157" r="5" /><circle className="map-node" cx="294" cy="110" r="5" /><circle className="map-node" cx="359" cy="57" r="5" />
              <circle className="map-target-ring" cx="226" cy="92" r="20" /><circle className="map-target-ring" cx="226" cy="92" r="12" /><circle className="map-node" cx="226" cy="92" r="4" />
              <path className="map-crosshair" d="M226 63v13m0 32v13m-29-29h13m32 0h13" />
            </svg>
            <div className="map-bottom"><span>COORD. 34° 08' N</span><span>NEW WORLDS AWAIT_</span></div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Catalog() {
  const { games, status } = useGameContext();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const genre = params.get('genre') || '';
  const platform = params.get('platform') || '';
  const [visible, setVisible] = useState(24);
  const genresAvailable = [...new Set(games.map(game => game.genre).filter(Boolean))].sort();
  const filtered = games.filter(game =>
    `${game.title} ${game.short_description || ''}`.toLowerCase().includes(query.toLowerCase()) &&
    (!genre || (game.genre || '').toLowerCase() === genre.toLowerCase()) &&
    (!platform || (game.platform || '').toLowerCase().includes(platform.toLowerCase()))
  );
  const updateFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
    setVisible(24);
  };
  return (
    <main className="content-wrap catalog-page">
      <div className="catalog-intro"><div className="eyebrow"><span /> THE COLLECTION</div><h1>FIND YOUR<br /><em>NEXT FAVORITE</em><span className="accent">.</span></h1><p>Explore the worlds, stories, and challenges waiting for you.</p></div>
      <div className="filters">
        <label className="search-field"><span aria-hidden="true">⌕</span><span className="sr-only">Search games</span><input type="search" value={query} onChange={event => updateFilter('q', event.target.value)} placeholder="Search for a game..." /></label>
        <label><span className="sr-only">Filter by genre</span><select value={genresAvailable.find(item => item.toLowerCase() === genre.toLowerCase()) || genre} onChange={event => updateFilter('genre', event.target.value)}><option value="">All genres</option>{genre && !genresAvailable.some(item => item.toLowerCase() === genre.toLowerCase()) && <option value={genre}>{genre}</option>}{genresAvailable.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
        <label><span className="sr-only">Filter by platform</span><select value={platform} onChange={event => updateFilter('platform', event.target.value)}><option value="">All platforms</option><option value="PC">PC</option><option value="Browser">Browser</option><option value="PlayStation">PlayStation</option><option value="Xbox">Xbox</option></select></label>
      </div>
      {status === 'error' && <p className="catalog-notice" role="status">The full game catalog is unavailable right now. You can still explore our featured picks.</p>}
      {status === 'loading' && <p className="catalog-notice" role="status">Loading more games…</p>}
      {status === 'offline' && <p className="catalog-notice" role="status">Offline edition: explore the featured games included in this file.</p>}
      <div className="results-heading"><h2>THE LINEUP <span className="accent">.</span></h2><span>{filtered.length} {filtered.length === 1 ? 'GAME' : 'GAMES'}</span></div>
      {filtered.length ? <div className="game-grid catalog-grid">{filtered.slice(0, visible).map(game => <GameCard key={game.id} game={game} />)}</div> : <div className="empty-state"><h2>NO GAMES FOUND.</h2><p>Try a different search or filter to find your next game.</p><button className="button-primary" onClick={() => { setParams({}); setVisible(24); }}>CLEAR FILTERS</button></div>}
      {visible < filtered.length && <div className="load-more"><button className="button-secondary" onClick={() => setVisible(visible + 24)}>SHOW MORE GAMES <span className="chevron chevron-down" aria-hidden="true" /></button></div>}
    </main>
  );
}

function GameDetails() {
  const { id } = useParams();
  const { games, status } = useGameContext();
  const game = games.find(item => String(item.id) === id);
  if (!game) return <main className="content-wrap detail-page"><Link className="back-link" to="/games"><span className="chevron chevron-left" aria-hidden="true" /> BACK TO GAMES</Link><h1>{status === 'loading' ? 'LOADING GAME...' : 'GAME NOT FOUND.'}</h1><p>{status === 'error' ? 'The full catalog is unavailable right now. Please try again later.' : status !== 'loading' && 'This game is not in the catalog.'}</p></main>;
  return (
    <main className="content-wrap detail-page">
      <Link className="back-link" to="/games"><span className="chevron chevron-left" aria-hidden="true" /> BACK TO GAMES</Link>
      <div className="detail-layout"><div className="detail-image"><img src={game.thumbnail} alt="" /></div><div className="detail-copy"><div className="eyebrow"><span /> GAME SPOTLIGHT</div><h1>{game.title}<span className="accent">.</span></h1><p className="detail-description">{game.short_description}</p><dl>{[['GENRE', game.genre], ['PLATFORM', game.platform], ['DEVELOPER', game.developer], ['PUBLISHER', game.publisher], ['RELEASE DATE', game.release_date]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Link className="button-primary" to="/games">EXPLORE MORE GAMES</Link></div></div>
    </main>
  );
}

function LegacyFilter({ type }) {
  const params = useParams();
  const value = type === 'platform' ? ({ 'pc games': 'PC', 'web browser': 'Browser' }[params[type].toLowerCase()] || params[type]) : params[type];
  return <Navigate to={`/games?${type}=${encodeURIComponent(value)}`} replace />;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash === '#genres') {
      document.getElementById('genres')?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function App() {
  const Router = process.env.REACT_APP_OFFLINE === 'true' ? HashRouter : BrowserRouter;
  return <GameProvider><Router><ScrollToTop /><Header /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/home" element={<Navigate to="/" replace />} />
    <Route path="/games" element={<Catalog />} />
    <Route path="/game/:id" element={<GameDetails />} />
    <Route path="/category/:genre" element={<LegacyFilter type="genre" />} />
    <Route path="/platform/:platform" element={<LegacyFilter type="platform" />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes><Footer /></Router></GameProvider>;
}

export default App;
