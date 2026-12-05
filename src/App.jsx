import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Clock3,
  Crown,
  Heart,
  Info,
  Menu,
  Play,
  Plus,
  Search,
  Sparkles,
  Star,
  X,
  User,
  Users,
  LogOut,
  Shield,
  Settings,
  LayoutDashboard,
  SlidersHorizontal,
  CreditCard,
  Mail,
  Baby,
} from "lucide-react";

const image = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const titles = [
  { id: 1, name: "The Last Light", type: "Film", year: 2024, genre: "Sci-fi", rating: "16+", score: 9.1, duration: "2h 08m", access: "premium", poster: image("photo-1518709268805-4e9042af9f23"), backdrop: image("photo-1518709268805-4e9042af9f23", 1800), synopsis: "On the edge of a dying world, one cartographer discovers a map that could bring the stars back.", cast: "Mara Voss · Elias Reed · Noor Vale" },
  { id: 2, name: "Northbound", type: "Series", year: 2024, genre: "Drama", rating: "13+", score: 8.7, duration: "2 seasons", access: "free", poster: image("photo-1464822759023-fed622ff2c3b"), backdrop: image("photo-1464822759023-fed622ff2c3b", 1800), synopsis: "A family returns to the quiet town they escaped, only to find the past waiting at the station.", cast: "Juno Hart · Theo Mills · Livia Cole" },
  { id: 3, name: "Neon Tokyo", type: "Film", year: 2023, genre: "Thriller", rating: "16+", score: 8.4, duration: "1h 52m", access: "premium", poster: image("photo-1519608487953-e999c86e7455"), backdrop: image("photo-1519608487953-e999c86e7455", 1800), synopsis: "A courier with no memory has one night to outrun a city that knows her name.", cast: "Kenji Aoki · Ada Stone · Min Park" },
  { id: 4, name: "The Blue Hour", type: "Film", year: 2022, genre: "Romance", rating: "13+", score: 8.2, duration: "1h 44m", access: "free", poster: image("photo-1499346030926-9a72daac6c63"), backdrop: image("photo-1499346030926-9a72daac6c63", 1800), synopsis: "Two strangers meet every evening at the same seaside cafe, until one evening changes everything.", cast: "Ari Lane · Sol Bennett · Uma Ford" },
  { id: 5, name: "Wild Isles", type: "Documentary", year: 2024, genre: "Nature", rating: "U", score: 9.3, duration: "6 episodes", access: "free", poster: image("photo-1500534623283-312aade485b7"), backdrop: image("photo-1500534623283-312aade485b7", 1800), synopsis: "A breathtaking journey through the last untouched corners of our planet.", cast: "Narrated by Imani Wells" },
  { id: 6, name: "After Atlas", type: "Series", year: 2023, genre: "Mystery", rating: "16+", score: 8.9, duration: "1 season", access: "premium", poster: image("photo-1511497584788-876760111969"), backdrop: image("photo-1511497584788-876760111969", 1800), synopsis: "Every answer in this town creates two new questions.", cast: "Milo Chen · Beatrice King · Oren Fox" },
  { id: 7, name: "Slow Burn", type: "Film", year: 2021, genre: "Drama", rating: "16+", score: 8.0, duration: "1h 57m", access: "free", poster: image("photo-1499750310107-5fef28a66643"), backdrop: image("photo-1499750310107-5fef28a66643", 1800), synopsis: "A chef rebuilds a forgotten restaurant and discovers the recipe for starting over.", cast: "Lena James · Ravi Shah · Kai West" },
  { id: 8, name: "Orbit", type: "Film", year: 2024, genre: "Sci-fi", rating: "13+", score: 8.6, duration: "2h 01m", access: "premium", poster: image("photo-1446776811953-b23d57bd21aa"), backdrop: image("photo-1446776811953-b23d57bd21aa", 1800), synopsis: "The final crewed mission leaves Earth with one impossible passenger.", cast: "Nia Brooks · Theo Grant · Isla Moon" },
];

const navItems = ["Home", "Series", "Films", "My List"];
const heroTitles = [titles[0], titles[2], titles[4], titles[7]];

function App() {
  const [active, setActive] = useState("Home");
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [myList, setMyList] = useState([2, 5]);
  const [toast, setToast] = useState("");
  const [expandedRows, setExpandedRows] = useState({});
  const [showAllContinue, setShowAllContinue] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [account, setAccount] = useState(null);
  const [authMode, setAuthMode] = useState(null);
  const [profiles, setProfiles] = useState([
    { id: 1, name: "Alex", avatar: "AM", kids: false },
    { id: 2, name: "Kids", avatar: "K", kids: true },
  ]);
  const [currentProfile, setCurrentProfile] = useState(1);
  const [showProfiles, setShowProfiles] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [filters, setFilters] = useState({ type: "All", genre: "All", access: "All" });
  const [player, setPlayer] = useState(null);
  const [subscription, setSubscription] = useState({ name: "Free", renews: false });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroTitles.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("luma-session") || "null");
      if (saved?.account) setAccount(saved.account);
      if (saved?.profiles?.length) setProfiles(saved.profiles);
      if (saved?.currentProfile) setCurrentProfile(saved.currentProfile);
      if (saved?.subscription) setSubscription(saved.subscription);
    } catch {
      window.localStorage.removeItem("luma-session");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("luma-session", JSON.stringify({ account, profiles, currentProfile, subscription }));
  }, [account, profiles, currentProfile, subscription]);

  const filtered = useMemo(() => {
    let result = titles;
    if (active === "Series") result = result.filter((title) => title.type === "Series");
    if (active === "Films") result = result.filter((title) => title.type === "Film");
    if (active === "My List") result = result.filter((title) => myList.includes(title.id));
    if (filters.type !== "All") result = result.filter((title) => title.type === filters.type);
    if (filters.genre !== "All") result = result.filter((title) => title.genre === filters.genre);
    if (filters.access !== "All") result = result.filter((title) => title.access === filters.access);
    if (query.trim()) result = result.filter((title) => `${title.name} ${title.genre}`.toLowerCase().includes(query.toLowerCase()));
    return result;
  }, [active, myList, query, filters]);

  const toggleList = (id) => {
    setMyList((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setToast(myList.includes(id) ? "Removed from My List" : "Added to My List");
    window.setTimeout(() => setToast(""), 2200);
  };

  const play = (title) => {
    if (!account) {
      setAuthMode("login");
      setToast("Sign in to start watching");
      window.setTimeout(() => setToast(""), 2200);
      return;
    }
    if (title.access === "premium" && subscription.name === "Free") {
      setActive("Pricing");
      setToast("Choose a plan to watch this title");
      window.setTimeout(() => setToast(""), 2200);
      return;
    }
    setSelected(null);
    setPlayer(title);
  };

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => { setActive("Home"); setQuery(""); }}>
          <span className="brand-mark">l</span><span>lu<span className="brand-accent">ma</span></span>
        </button>
        <nav className={`main-nav ${mobileNav ? "open" : ""}`}>
          {navItems.map((item) => <button key={item} className={active === item ? "active" : ""} onClick={() => { setActive(item); setQuery(""); setMobileNav(false); }}>{item}</button>)}
          <button onClick={() => { setActive("Pricing"); setMobileNav(false); }}>Plans</button>
          {account?.admin && <button onClick={() => { setActive("Admin"); setMobileNav(false); }}>Admin</button>}
        </nav>
        <div className="top-actions">
          <div className="search-wrap"><Search size={17} /><input value={query} onChange={(event) => { setQuery(event.target.value); setActive("Search"); }} placeholder="Titles, genres..." aria-label="Search titles" /></div>
          <button className="icon-btn notification" aria-label="Notifications" onClick={() => setShowNotifications((current) => !current)}><Bell size={19} /><i /></button>
          {account ? (
            <button className="profile" onClick={() => setShowProfiles((current) => !current)}><span className="avatar">{profiles.find((profile) => profile.id === currentProfile)?.avatar || "AM"}</span><ChevronDown size={15} /></button>
          ) : (
            <button className="profile sign-in" onClick={() => setAuthMode("login")}><User size={16} /> Sign in</button>
          )}
          <button className="icon-btn menu-btn" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle menu"><Menu size={21} /></button>
        </div>
      </header>

      {showNotifications && <Notifications onClose={() => setShowNotifications(false)} />}
      {showProfiles && account && <ProfileMenu profiles={profiles} currentProfile={currentProfile} onSelect={(id) => { setCurrentProfile(id); setShowProfiles(false); }} onAdd={() => {
        const name = window.prompt("Profile name");
        if (!name?.trim()) return;
        const isKids = window.confirm("Create this as a kids profile?");
        const next = { id: Date.now(), name: name.trim(), avatar: name.trim().slice(0, 2).toUpper(), kids: isKids };
        setProfiles((current) => [...current, next]);
        setCurrentProfile(next.id);
        setShowProfiles(false);
      }} onLogout={() => { setAccount(null); setShowProfiles(false); setActive("Home"); }} />}
      {authMode && <AuthModal mode={authMode} onMode={setAuthMode} onClose={() => setAuthMode(null)} onSuccess={(auth) => { setAccount(auth); setAuthMode(null); notify(auth.verified ? "Welcome to Luma" : "Account created — verify your email"); }} />}

      {active === "Pricing" ? <Pricing subscription={subscription} onBack={() => setActive("Home")} onChoose={(plan) => setSubscription({ name: plan.name, renews: plan.name !== "Free" })} /> : active === "Admin" ? (
        <AdminDashboard titlesCount={titles.length} onBack={() => setActive("Home")} />
      ) : (
        <>
          {active === "Home" && <Hero title={heroTitles[heroIndex]} activeIndex={heroIndex} onChange={setHeroIndex} onPlay={play} onInfo={setSelected} />}
          <main className="content">
            {active === "Search" && <div className="page-heading"><span className="eyebrow">DISCOVER</span><h1>{query ? `Results for “${query}”` : "Search Luma"}</h1><p>Find your next favourite story.</p></div>}
            {active === "My List" && <div className="page-heading"><span className="eyebrow">YOUR LIBRARY</span><h1>My List</h1><p>Everything you want to watch, in one place.</p></div>}
            {active !== "Search" && active !== "My List" && active !== "Home" && <div className="page-heading compact"><span className="eyebrow">CURATED FOR YOU</span><h1>{active}</h1></div>}
            {active !== "Home" && <Filters filters={filters} onChange={setFilters} />}
            {active === "Home" && <ContinueRow titles={showAllContinue ? titles.slice(1) : titles.slice(1, 4)} expanded={showAllContinue} onPlay={play} onViewAll={() => setShowAllContinue((current) => !current)} />}
            {active === "Home" && <TitleRow rowKey="trending" heading="Trending this week" titles={expandedRows.trending ? titles : titles.slice(0, 6)} expanded={expandedRows.trending} onViewAll={() => setExpandedRows((current) => ({ ...current, trending: !current.trending }))} onPlay={play} onInfo={setSelected} onToggle={toggleList} />}
            {active === "Home" && <TitleRow rowKey="recommended" heading="Because you watched Northbound" titles={expandedRows.recommended ? titles : titles.slice(3, 8)} expanded={expandedRows.recommended} onViewAll={() => setExpandedRows((current) => ({ ...current, recommended: !current.recommended }))} onPlay={play} onInfo={setSelected} onToggle={toggleList} />}
            {(active !== "Home") && (filtered.length ? <TitleGrid titles={filtered} onPlay={play} onInfo={setSelected} onToggle={toggleList} /> : <EmptyState query={query} />)}
            {active === "Home" && <section className="editorial"><div><span className="eyebrow">LUMA ORIGINALS</span><h2>Stories with<br /><em>something to say.</em></h2><p>Independent voices. Unforgettable worlds. A new selection every Friday.</p><button className="text-link" onClick={() => setActive("Films")}>Explore originals <ChevronRight size={17} /></button></div><div className="editorial-art"><Sparkles size={26} /><span>New<br />voices</span></div></section>}
          </main>
        </>
      )}
      <footer><span className="brand-footer">luma</span><span>Stories worth staying up for.</span><span className="footer-copy">© 2024 Luma · Made for curious minds</span></footer>
      {selected && <Details title={selected} inList={myList.includes(selected.id)} onPlay={() => play(selected)} onToggle={() => toggleList(selected.id)} onClose={() => setSelected(null)} />}
      {player && <VideoPlayer title={player} onClose={() => setPlayer(null)} />}
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </div>
  );
}

function Hero({ title, activeIndex, onChange, onPlay, onInfo }) {
  return <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, #090a0f 0%, rgba(9,10,15,.78) 35%, rgba(9,10,15,.1) 76%), linear-gradient(0deg, #090a0f 0%, transparent 35%), url(${title.backdrop})` }}>
    <div className="hero-copy"><span className="eyebrow"><Crown size={13} /> LUMA PREMIERE</span><h1>{title.name}</h1><div className="meta"><span className="imdb">★ {title.score}</span><span>{title.year}</span><span>{title.rating}</span><span>{title.duration}</span></div><p>{title.synopsis}</p><div className="hero-actions"><button className="btn primary" onClick={() => onPlay(title)}><Play size={17} fill="currentColor" /> Watch now</button><button className="btn secondary" onClick={() => onInfo(title)}><Info size={17} /> Details</button></div></div>
    <div className="hero-dots" aria-label="Featured titles">{heroTitles.map((heroTitle, index) => <button key={heroTitle.id} className={index === activeIndex ? "active" : ""} onClick={() => onChange(index)} aria-label={`Show ${heroTitle.name}`}><span /></button>)}</div>
  </section>;
}

function ContinueRow({ titles, expanded, onPlay, onViewAll }) {
  return <section className="content-section continue-section"><div className="section-title"><h2>Continue watching</h2><button className="text-link" onClick={onViewAll}>{expanded ? "Show less" : "See all"} <ChevronRight size={16} /></button></div><div className={`continue-row ${expanded ? "expanded" : ""}`}>{titles.map((title, index) => <button className="continue-card" key={title.id} onClick={() => onPlay(title)}><img src={title.poster} alt="" /><span className="continue-info"><strong>{title.name}</strong><small>Episode {index + 2} · {index + 1}h 12m left</small><span className="progress"><i style={{ width: `${[62, 34, 78, 51, 27, 68, 42][index]}%` }} /></span></span><Play className="continue-play" size={18} fill="currentColor" /></button>)}</div></section>;
}

function TitleRow({ heading, titles: rowTitles, expanded, onViewAll, onPlay, onInfo, onToggle }) {
  return <section className="content-section"><div className="section-title"><h2>{heading}</h2><button className="text-link" onClick={onViewAll}>{expanded ? "Show less" : "View all"} <ChevronRight size={16} /></button></div>{expanded ? <div className="title-grid row-grid">{rowTitles.map((title) => <TitleCard key={title.id} title={title} onPlay={onPlay} onInfo={onInfo} onToggle={onToggle} />)}</div> : <div className="title-row">{rowTitles.map((title) => <TitleCard key={title.id} title={title} onPlay={onPlay} onInfo={onInfo} onToggle={onToggle} />)}</div>}</section>;
}

function TitleGrid({ titles: gridTitles, onPlay, onInfo, onToggle }) {
  return <div className="title-grid">{gridTitles.map((title) => <TitleCard key={title.id} title={title} onPlay={onPlay} onInfo={onInfo} onToggle={onToggle} />)}</div>;
}

function TitleCard({ title, onPlay, onInfo, onToggle }) {
  return <article className="title-card" onClick={() => onInfo(title)}><div className="poster-wrap"><img src={title.poster} alt={`${title.name} poster`} loading="lazy" /><div className="card-hover"><button onClick={(event) => { event.stopPropagation(); onPlay(title); }} aria-label={`Play ${title.name}`}><Play size={16} fill="currentColor" /></button><button onClick={(event) => { event.stopPropagation(); onToggle(title.id); }} aria-label={`Add ${title.name} to list`}><Plus size={16} /></button><button onClick={(event) => { event.stopPropagation(); onInfo(title); }} aria-label={`More about ${title.name}`}><Info size={16} /></button></div>{title.access === "premium" && <span className="premium-pill"><Crown size={11} /> Premium</span>}<span className="poster-rating">★ {title.score}</span></div><div className="card-copy"><h3>{title.name}</h3><span>{title.year} · {title.type} · {title.genre}</span></div></article>;
}

function Details({ title, inList, onPlay, onToggle, onClose }) {
  return <div className="modal-backdrop" onClick={onClose}><section className="details-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="Close details"><X size={20} /></button><div className="details-image" style={{ backgroundImage: `linear-gradient(0deg, #14141c 0%, transparent 80%), url(${title.backdrop})` }} /><div className="details-copy"><span className="eyebrow">{title.access === "premium" ? "PREMIUM TITLE" : "FREE TO WATCH"}</span><h2>{title.name}</h2><div className="meta"><span className="imdb">★ {title.score}</span><span>{title.year}</span><span>{title.rating}</span><span>{title.duration}</span></div><p>{title.synopsis}</p><small className="cast"><b>Cast:</b> {title.cast}</small><div className="hero-actions"><button className="btn primary" onClick={onPlay}><Play size={17} fill="currentColor" /> Watch now</button><button className="btn secondary" onClick={onToggle}>{inList ? <Check size={17} /> : <Plus size={17} />} {inList ? "In My List" : "My List"}</button></div></div></section></div>;
}

function EmptyState({ query }) {
  return <div className="empty-state"><Search size={28} /><h2>{query ? "No titles found" : "Your list is empty"}</h2><p>{query ? "Try a different title, genre or spelling." : "Save films and series here to find them quickly."}</p></div>;
}

function AuthModal({ mode, onMode, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [verification, setVerification] = useState(false);
  const [error, setError] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`/api/auth/${mode === "register" ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not complete sign in");
      if (mode === "register") {
        setVerification(true);
        fetch("/api/notifications/email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.email, subject: "Verify your Luma account", message: "Use the verification option in Luma to verify your email address." }),
        }).catch(() => {});
        return;
      }
      onSuccess(result.data.user);
    } catch (requestError) {
      setError(requestError.message);
    }
  };
  const verifyEmail = async () => {
    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Verification failed");
      onSuccess({ name: form.name, email: form.email, admin: false, verified: true });
    } catch (requestError) {
      setError(requestError.message);
    }
  };
  return <div className="modal-backdrop" onClick={onClose}><section className="auth-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>{verification ? <div className="auth-verification"><Mail size={28} /><span className="eyebrow">CHECK YOUR INBOX</span><h2>Verify your email</h2><p>We sent a verification option to {form.email || "your email"}.</p>{error && <p className="auth-error">{error}</p>}<button className="btn primary" onClick={verifyEmail}>I verified my email</button></div> : <><span className="eyebrow">{mode === "login" ? "WELCOME BACK" : "JOIN LUMA"}</span><h2>{mode === "login" ? "Sign in" : "Create account"}</h2><form onSubmit={submit}>{mode === "register" && <label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" /></label>}<label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label><label>Password<input required type="password" minLength={6} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 6 characters" /></label>{error && <p className="auth-error">{error}</p>}<button className="btn primary" type="submit">{mode === "login" ? "Sign in" : "Create account"}</button></form><button className="auth-switch" onClick={() => onMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "New to Luma? Create an account" : "Already have an account? Sign in"}</button></>}</section></div>;
}

function ProfileMenu({ profiles, currentProfile, onSelect, onAdd, onLogout }) {
  return <div className="profile-menu"><span className="menu-label">WHO'S WATCHING?</span>{profiles.map((profile) => <button key={profile.id} className={profile.id === currentProfile ? "active" : ""} onClick={() => onSelect(profile.id)}><span className="avatar">{profile.avatar}</span><span>{profile.name}{profile.kids && <small><Baby size={11} /> Kids</small>}</span>{profile.id === currentProfile && <Check size={15} />}</button>)}<button onClick={onAdd}><Plus size={16} /> Add profile</button><hr /><button onClick={onLogout}><LogOut size={16} /> Sign out</button></div>;
}

function Notifications({ onClose }) {
  return <div className="notifications-panel"><div className="section-title"><h2>Notifications</h2><button className="icon-btn" onClick={onClose}><X size={16} /></button></div><article><span className="notification-dot" /><div><strong>New episodes ready</strong><p>Northbound has 2 new episodes.</p><small>Today</small></div></article><article><span className="notification-dot gold" /><div><strong>Friday Originals</strong><p>A new Luma premiere is coming this week.</p><small>Yesterday</small></div></article></div>;
}

function VideoPlayer({ title, onClose }) {
  return <div className="player-backdrop"><section className="video-player"><button className="modal-close" onClick={onClose} aria-label="Close player"><X size={20} /></button><video poster={title.backdrop} controls autoPlay><source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" /><track kind="captions" /></video><div className="player-copy"><span className="eyebrow">NOW PLAYING</span><h2>{title.name}</h2><p>{title.synopsis}</p></div></section></div>;
}

function AdminDashboard({ titlesCount, onBack }) {
  return <main className="admin-page"><button className="back-link" onClick={onBack}><ChevronLeft size={17} /> Back to Luma</button><div className="admin-heading"><div><span className="eyebrow"><LayoutDashboard size={13} /> ADMIN</span><h1>Dashboard</h1></div><button className="btn secondary"><Settings size={16} /> Settings</button></div><div className="admin-stats"><article><span>Active users</span><strong>12,480</strong><small>+8.2% this month</small></article><article><span>Catalog titles</span><strong>{titlesCount}</strong><small>Across movies and series</small></article><article><span>Subscribers</span><strong>3,926</strong><small>68% renewal rate</small></article><article><span>Revenue</span><strong>₹8.42L</strong><small>Monthly recurring</small></article></div><section className="admin-table"><div className="section-title"><h2>Recent titles</h2><button className="btn secondary"><Plus size={15} /> Add title</button></div><div className="table-row table-head"><span>Title</span><span>Type</span><span>Access</span><span>Status</span></div>{titles.map((title) => <div className="table-row" key={title.id}><strong>{title.name}</strong><span>{title.type}</span><span>{title.access}</span><span className="status">Published</span></div>)}</section></main>;
}

function Filters({ filters, onChange }) {
  return <div className="catalog-filters">
    <SlidersHorizontal size={16} />
    <select aria-label="Title type" value={filters.type} onChange={(event) => onChange({ ...filters, type: event.target.value })}><option>All</option><option>Film</option><option>Series</option></select>
    <select aria-label="Genre" value={filters.genre} onChange={(event) => onChange({ ...filters, genre: event.target.value })}><option>All</option><option>Sci-fi</option><option>Drama</option><option>Thriller</option><option>Romance</option><option>Nature</option><option>Mystery</option></select>
    <select aria-label="Access" value={filters.access} onChange={(event) => onChange({ ...filters, access: event.target.value })}><option>All</option><option value="free">Free</option><option value="premium">Premium</option></select>
  </div>;
}

function Pricing({ onBack, subscription, onChoose }) {
  const plans = [{ name: "Free", price: "₹0", desc: "A taste of Luma", features: ["Selected free titles", "HD streaming", "1 screen"] }, { name: "Standard", price: "₹299", desc: "More stories, more often", features: ["Full library access", "Full HD streaming", "2 screens"], featured: true }, { name: "Premium", price: "₹499", desc: "The complete experience", features: ["Full library access", "4K Ultra HD", "4 screens"] }];
  const choosePlan = async (plan) => {
    if (plan.name === "Free") {
      onChoose(plan);
      return;
    }
    try {
      const response = await fetch("/api/payments/razorpay/test-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: plan.name, userId: "guest" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not create payment order");
      onChoose(plan);
      if (result.data.keyId !== "rzp_test_demo" && window.Razorpay) {
        new window.Razorpay({
          key: result.data.keyId,
          amount: result.data.amount,
          currency: result.data.currency,
          name: "Luma",
          description: `${plan.name} subscription`,
          order_id: result.data.orderId,
        }).open();
      }
    } catch (error) {
      window.alert(error.message);
    }
  };
  return <main className="pricing-page"><button className="back-link" onClick={onBack}><ChevronLeft size={17} /> Back to browse</button><div className="pricing-heading"><span className="eyebrow"><Sparkles size={13} /> FIND YOUR FIT</span><h1>More stories.<br /><em>One simple plan.</em></h1><p>Cancel anytime. Start watching in seconds.</p></div><div className="plans">{plans.map((plan) => <article className={`plan ${plan.featured ? "featured" : ""}`} key={plan.name}>{plan.featured && <span className="popular">MOST POPULAR</span>}<h2>{plan.name}</h2><p>{plan.desc}</p><strong>{plan.price}<small>{plan.name !== "Free" && "/ month"}</small></strong><button className={`btn ${plan.featured ? "primary" : "secondary"}`} disabled={subscription.name === plan.name} onClick={() => choosePlan(plan)}>{subscription.name === plan.name ? "Current plan" : plan.name === "Free" ? "Choose Free" : "Pay with Razorpay"}</button>{plan.name !== "Free" && <label className="autopay"><input type="checkbox" defaultChecked /> Enable monthly autopay</label>}<div className="plan-features">{plan.features.map((feature) => <span key={feature}><Check size={15} />{feature}</span>)}</div></article>)}</div></main>;
}

export default App;
