import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useApp } from "../store";

export default function Layout() {
  const { topics, progress } = useApp();
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem("groundwork.theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("groundwork.theme", theme); }, [theme]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const done = topics.filter(t => progress.done[t.id]).length;
  return (
    <>
      <header className="top">
        <Link className="brand" to="/"><img src="./logo.svg" alt="" width="28" height="28" /><span>Groundwork</span></Link>
        <nav>
          <NavLink to="/" end>Roadmap</NavLink>
          <NavLink to="/topics">All topics</NavLink>
          <NavLink to="/plan">Study plan</NavLink>
          <NavLink to="/drill">Interview drill</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <div className="top-right">
          <span className="pill" title="Topics done">{done} / {topics.length} done</span>
          <button className="icon-btn" onClick={() => setTheme(t => (t === "dark" ? "light" : "dark"))} aria-label="Switch light or dark theme">◐</button>
        </div>
      </header>
      <main><Outlet key={theme} /></main>
      <footer className="foot">Groundwork is a free study roadmap. Your progress stays in this browser. <Link to="/about">Back it up</Link></footer>
    </>
  );
}
