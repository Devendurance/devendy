import { useEffect, useRef, useState } from "react";
import { CalendarDays, ExternalLink, MessageCircle } from "lucide-react";
import { useGSAP } from "@gsap/react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { navigation, siteMeta } from "@/content/site";

gsap.registerPlugin(useGSAP);

const MOBILE_BREAKPOINT = 900;
const CLOSE_DURATION = 430;
type CloseReason = "explicit" | "route" | "resize";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`menu-icon ${open ? "is-open" : ""}`} aria-hidden="true">
      <span className="menu-icon-line menu-icon-line-top" />
      <span className="menu-icon-line menu-icon-line-middle" />
      <span className="menu-icon-line menu-icon-line-bottom" />
    </span>
  );
}

function isModifiedClick(event: React.MouseEvent<HTMLAnchorElement>) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

export default function MobileNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const footerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);
  const pageScrollYRef = useRef(0);
  const scrollCapturedRef = useRef(false);
  const closingForRouteRef = useRef(false);
  const closingForResizeRef = useRef(false);

  useGSAP(() => {
    if (!rendered) return;
    let frame = 0;
    frame = window.requestAnimationFrame(() => {
      if (!sheetRef.current || !overlayRef.current) return;

      const links = Object.values(linkRefs.current).filter((link): link is HTMLAnchorElement => Boolean(link));
      gsap.set(overlayRef.current, { autoAlpha: 0 });
      gsap.set(sheetRef.current, { xPercent: -102, autoAlpha: 1 });
      gsap.set(links, { autoAlpha: 0, x: -32 });
      if (footerRef.current) gsap.set(footerRef.current, { autoAlpha: 0, y: 16 });

      const timeline = gsap.timeline({ paused: true });
      timeline
        .to(overlayRef.current, { autoAlpha: 1, duration: 0.18, ease: "none" }, 0)
        .to(sheetRef.current, { xPercent: 0, duration: 0.5, ease: "power3.out" }, 0)
        .to(links, { autoAlpha: 1, x: 0, duration: 0.28, ease: "power2.out", stagger: 0.055 }, 0.16)
        .to(footerRef.current, { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" }, 0.47);
      timelineRef.current = timeline;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(overlayRef.current, { autoAlpha: open ? 1 : 0 });
        gsap.set(sheetRef.current, { xPercent: open ? 0 : -102 });
        gsap.set(links, { autoAlpha: open ? 1 : 0, x: open ? 0 : -32 });
        if (footerRef.current) gsap.set(footerRef.current, { autoAlpha: open ? 1 : 0, y: open ? 0 : 16 });
      } else if (open) timeline.play();
    });
    return () => {
      window.cancelAnimationFrame(frame);
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, { scope: rootRef, dependencies: [rendered], revertOnUpdate: true });

  useEffect(() => {
    const timeline = timelineRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = Object.values(linkRefs.current).filter((link): link is HTMLAnchorElement => Boolean(link));

    if (reduce || !timeline) {
      if (overlayRef.current) gsap.set(overlayRef.current, { autoAlpha: open ? 1 : 0 });
      if (sheetRef.current) gsap.set(sheetRef.current, { xPercent: open ? 0 : -102 });
      gsap.set(links, { autoAlpha: open ? 1 : 0, x: open ? 0 : -32 });
      if (footerRef.current) gsap.set(footerRef.current, { autoAlpha: open ? 1 : 0, y: open ? 0 : 16 });
      return;
    }

    if (open) timeline.timeScale(1).play();
    else timeline.timeScale(1.8).reverse();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "mobile-nav", locked: true, scrollY: pageScrollYRef.current } }));
    return () => {
      window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "mobile-nav", locked: false } }));
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let frame = 0;
    const restorePagePosition = () => {
      if (Math.abs(window.scrollY - pageScrollYRef.current) > 0.5) {
        window.scrollTo({ top: pageScrollYRef.current, behavior: "auto" });
      }
      frame = window.requestAnimationFrame(restorePagePosition);
    };
    frame = window.requestAnimationFrame(restorePagePosition);
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${MOBILE_BREAKPOINT + 1}px)`);
    const handleChange = (event: MediaQueryListEvent) => {
      if (!event.matches || !open) return;
      closeMenu("resize");
      window.requestAnimationFrame(() => {
        const desktopTarget = document.querySelector<HTMLElement>(".site-header .site-nav .nav-link")
          ?? document.querySelector<HTMLElement>(".site-header .brand");
        desktopTarget?.focus({ preventScroll: true });
      });
    };
    media.addEventListener?.("change", handleChange);
    return () => media.removeEventListener?.("change", handleChange);
  }, [open]);

  useEffect(() => () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    if (unmountTimerRef.current !== null) window.clearTimeout(unmountTimerRef.current);
  }, []);

  const closeMenu = (reason: CloseReason = "explicit") => {
    closingForRouteRef.current = reason === "route";
    closingForResizeRef.current = reason === "resize";
    setOpen(false);
    if (unmountTimerRef.current !== null) window.clearTimeout(unmountTimerRef.current);
    const closeImmediately = reason === "resize" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    unmountTimerRef.current = window.setTimeout(() => {
      setRendered(false);
      window.scrollTo({ top: pageScrollYRef.current, behavior: "auto" });
      scrollCapturedRef.current = false;
      window.setTimeout(() => {
        closingForRouteRef.current = false;
        closingForResizeRef.current = false;
      }, 100);
      unmountTimerRef.current = null;
    }, closeImmediately ? 0 : CLOSE_DURATION);
  };

  const navigateFromMenu = (href: string) => {
    if (href === location.pathname) {
      closeMenu();
      return;
    }
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    closingForRouteRef.current = true;
    closeMenu("route");
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      navigate(href);
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : CLOSE_DURATION);
  };

  const lockBeforeOpen = () => {
    if (!open) {
      pageScrollYRef.current = window.scrollY;
      scrollCapturedRef.current = true;
    }
    window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "mobile-nav", locked: true, scrollY: pageScrollYRef.current } }));
  };

  return (
    <div ref={rootRef} className="mobile-navigation">
      <DialogPrimitive.Root
        open={open}
        onOpenChange={(nextOpen) => {
          if (nextOpen) {
            if (!scrollCapturedRef.current) {
              pageScrollYRef.current = window.scrollY;
              scrollCapturedRef.current = true;
            }
            if (unmountTimerRef.current !== null) window.clearTimeout(unmountTimerRef.current);
            unmountTimerRef.current = null;
            setRendered(true);
            setOpen(true);
          } else {
            closeMenu();
          }
        }}
      >
        <DialogPrimitive.Trigger asChild>
          <button
            ref={triggerRef}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation-sheet"
            onPointerDown={(event) => {
              lockBeforeOpen();
              // Keep the sticky trigger from being scrolled to its pre-sticky
              // document position while the dialog mounts.
              if (event.pointerType === "mouse") event.preventDefault();
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") lockBeforeOpen();
            }}
          >
            <MenuIcon open={open} />
          </button>
        </DialogPrimitive.Trigger>

        {rendered ? <DialogPrimitive.Portal forceMount>
          <DialogPrimitive.Overlay
            ref={overlayRef}
            className="mobile-nav-overlay"
            data-state={open ? "open" : "closed"}
            aria-hidden="true"
            style={{ pointerEvents: open ? "auto" : "none" }}
          />
          <DialogPrimitive.Content
            ref={sheetRef}
            id="mobile-navigation-sheet"
            className="mobile-nav-dialog"
            data-state={open ? "open" : "closed"}
            aria-hidden={!open}
            forceMount
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              if (!closingForRouteRef.current && !closingForResizeRef.current) {
                window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
              }
            }}
          >
            <div className="mobile-nav-topbar">
              <NavLink className="brand" to="/" aria-label="Endurance Udoh home" onClick={(event) => { if (!isModifiedClick(event)) { event.preventDefault(); navigateFromMenu("/"); } }}>
                <span className="brand-dot" aria-hidden="true" />
                <span>ENDURANCE UDOH</span>
              </NavLink>
              <DialogPrimitive.Close asChild>
                <button className="mobile-nav-close" type="button" aria-label="Close navigation">
                  <MenuIcon open />
                </button>
              </DialogPrimitive.Close>
            </div>

            <div className="mobile-nav-scroll">
              <p className="mobile-nav-annotation annotation">field index / navigation</p>
              <nav className="mobile-nav-links" aria-label="Primary navigation">
                {navigation.map((item, index) => (
                  <NavLink
                    key={item.href}
                    ref={(node) => { linkRefs.current[item.href] = node; }}
                    to={item.href}
                    className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}
                    onClick={(event) => {
                      if (isModifiedClick(event)) return;
                      event.preventDefault();
                      navigateFromMenu(item.href);
                    }}
                  >
                    <span className="mobile-nav-link-index">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.label}</span>
                    <span className="mobile-nav-link-mark" aria-hidden="true">↗</span>
                  </NavLink>
                ))}
              </nav>
            </div>

            <div ref={footerRef} className="mobile-nav-footer">
              <NavLink className="header-cta mobile-nav-cta" to="/contact" onClick={(event) => { if (!isModifiedClick(event)) { event.preventDefault(); navigateFromMenu("/contact"); } }}>
                Start a conversation <ExternalLink size={14} aria-hidden="true" />
              </NavLink>
              <div className="mobile-nav-socials" aria-label="Social links">
                <a href={siteMeta.links.x} target="_blank" rel="noreferrer"><ExternalLink size={14} aria-hidden="true" /> X</a>
                <a href={siteMeta.links.telegram} target="_blank" rel="noreferrer"><MessageCircle size={14} aria-hidden="true" /> Telegram</a>
                <a href={siteMeta.links.calendly} target="_blank" rel="noreferrer"><CalendarDays size={14} aria-hidden="true" /> Book time</a>
              </div>
            </div>
            <DialogPrimitive.Title className="sr-only">Mobile navigation</DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">Navigate Endurance Udoh’s portfolio.</DialogPrimitive.Description>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal> : null}
      </DialogPrimitive.Root>
    </div>
  );
}
