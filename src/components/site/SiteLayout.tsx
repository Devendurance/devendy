import { useEffect, useRef } from "react";
import { CalendarDays, ExternalLink, MessageCircle } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import Lenis from "lenis";
import { navigation, siteMeta } from "@/content/site";
import MobileNavigation from "@/components/site/MobileNavigation";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: "auto" });
    const timer = window.setTimeout(() => mainRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      prevent: (node) => Boolean(node.closest(".project-preview-dialog, .mobile-nav-dialog")),
    });
    const locks = new Set<string>();
    // Lenis calls preventDefault on touchmove while stopped, so a lock must only
    // be taken when a modal is actually open. Locking on pointerdown freezes
    // mobile scrolling when a swipe starts on a preview card and never opens it.
    const onScrollLockChange = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string; locked?: boolean }>).detail;
      if (!detail?.key) return;
      if (detail.locked) locks.add(detail.key);
      else locks.delete(detail.key);
      if (locks.size > 0) {
        lenis.stop();
        if (typeof (detail as { scrollY?: number }).scrollY === "number") {
          const scrollY = (detail as { scrollY: number }).scrollY;
          lenis.scrollTo(scrollY, { immediate: true, force: true });
          window.scrollTo({ top: scrollY, behavior: "auto" });
        }
      }
      else lenis.start();
    };
    window.addEventListener("endy:scroll-lock", onScrollLockChange);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("endy:scroll-lock", onScrollLockChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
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
          <MobileNavigation />
          <nav className="site-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink key={item.href} to={item.href} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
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
