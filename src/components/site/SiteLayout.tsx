import { useEffect, useRef, useState } from "react";
import { CalendarDays, ExternalLink, Menu, MessageCircle, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import Lenis from "lenis";
import { navigation, siteMeta } from "@/content/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    if (!location.hash) window.scrollTo({ top: 0, behavior: "auto" });
    const timer = window.setTimeout(() => mainRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const lenis = new Lenis({ autoRaf: false, smoothWheel: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="Endurance Udoh home">
            <span className="brand-dot" aria-hidden="true" />
            <span>ENDURANCE UDOH</span>
          </Link>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <nav className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink key={item.href} to={item.href} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={() => setMenuOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link className="header-cta" to="/contact">Start a conversation <ExternalLink size={14} aria-hidden="true" /></Link>
        </div>
      </header>
      <main id="main-content" ref={mainRef} tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div>
          <p className="footer-signoff">Build first. Verify what works. Teach from the evidence.</p>
          <p className="footer-small">© {new Date().getFullYear()} Endurance Udoh</p>
        </div>
        <div className="footer-links">
          <a href={siteMeta.links.x} target="_blank" rel="noreferrer"><ExternalLink size={14} aria-hidden="true" /> X</a>
          <a href={siteMeta.links.telegram} target="_blank" rel="noreferrer"><MessageCircle size={14} aria-hidden="true" /> Telegram</a>
          <a href={siteMeta.links.calendly} target="_blank" rel="noreferrer"><CalendarDays size={14} aria-hidden="true" /> Book time</a>
        </div>
      </footer>
    </div>
  );
}
