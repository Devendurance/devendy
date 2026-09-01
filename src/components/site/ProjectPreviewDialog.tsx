import { cloneElement, useEffect, useRef, useState, type KeyboardEvent, type ReactElement } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Project, ProjectVisual } from "@/content/types";
import { getProjectPreviewVisual, getVerifiedLiveLink } from "@/lib/content";

type ProjectPreviewDialogProps = {
  project: Project;
  index: number;
  visuals: ProjectVisual[];
  activeVisualIndex: number;
  onSelectVisual: (index: number) => void;
  children: ReactElement;
};

export function ProjectPreviewDialog({
  project,
  index,
  visuals,
  activeVisualIndex,
  onSelectVisual,
  children,
}: ProjectPreviewDialogProps) {
  const [open, setOpen] = useState(false);
  const [failedPreview, setFailedPreview] = useState(false);
  const [failedThumbnail, setFailedThumbnail] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchState = useRef<{ y: number } | null>(null);
  const visual = visuals[activeVisualIndex];
  const preview = getProjectPreviewVisual(visual);
  const liveLink = getVerifiedLiveLink(project);
  const number = String(activeVisualIndex + 1).padStart(2, "0");
  const total = String(visuals.length).padStart(2, "0");

  const lockBeforeOpen = () => {
    window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "project-preview", locked: true, scrollY: window.scrollY } }));
  };

  useEffect(() => {
    setFailedPreview(false);
    setFailedThumbnail(false);
  }, [activeVisualIndex, visual.src]);

  useEffect(() => {
    if (open && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [open, activeVisualIndex]);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "project-preview", locked: true, scrollY: window.scrollY } }));
    return () => {
      window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "project-preview", locked: false } }));
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const getScrollDelta = (event: WheelEvent | TouchEvent) => {
      if (event instanceof WheelEvent) return event.deltaY;
      const touch = event.touches[0];
      const previous = touchState.current;
      if (!touch || !previous) return 0;
      const delta = previous.y - touch.clientY;
      previous.y = touch.clientY;
      return delta;
    };
    const isInDialog = (target: EventTarget | null) => target instanceof Element && Boolean(target.closest(".project-preview-dialog"));
    const isInScroller = (target: EventTarget | null) => target instanceof Element && Boolean(target.closest(".project-preview-scroll"));
    const canScroll = (delta: number) => {
      const element = scrollRef.current;
      if (!element || delta === 0) return false;
      const max = element.scrollHeight - element.clientHeight;
      if (max <= 0) return false;
      return delta > 0 ? element.scrollTop < max : element.scrollTop > 0;
    };
    const routeToScroller = (delta: number) => {
      const element = scrollRef.current;
      if (!element || delta === 0) return;
      element.scrollTop = Math.max(0, Math.min(element.scrollTop + delta, element.scrollHeight - element.clientHeight));
    };
    const onWheel = (event: WheelEvent) => {
      if (!isInDialog(event.target)) return;
      if (isInScroller(event.target)) {
        if (!canScroll(event.deltaY)) event.preventDefault();
        return;
      }
      event.preventDefault();
      routeToScroller(event.deltaY);
    };
    const onTouchStart = (event: TouchEvent) => {
      if (!isInDialog(event.target)) return;
      const touch = event.touches[0];
      if (touch) touchState.current = { y: touch.clientY };
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!isInDialog(event.target) || !touchState.current) return;
      const delta = getScrollDelta(event);
      if (isInScroller(event.target)) {
        if (!canScroll(delta)) event.preventDefault();
        return;
      }
      event.preventDefault();
      routeToScroller(delta);
    };
    const onTouchEnd = () => {
      touchState.current = null;
    };

    document.addEventListener("wheel", onWheel, { capture: true, passive: false });
    document.addEventListener("touchstart", onTouchStart, { capture: true, passive: true });
    document.addEventListener("touchmove", onTouchMove, { capture: true, passive: false });
    document.addEventListener("touchend", onTouchEnd, { capture: true, passive: true });
    document.addEventListener("touchcancel", onTouchEnd, { capture: true, passive: true });
    return () => {
      document.removeEventListener("wheel", onWheel, true);
      document.removeEventListener("touchstart", onTouchStart, true);
      document.removeEventListener("touchmove", onTouchMove, true);
      document.removeEventListener("touchend", onTouchEnd, true);
      document.removeEventListener("touchcancel", onTouchEnd, true);
      touchState.current = null;
    };
  }, [open]);

  const selectBoundaryVisual = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= visuals.length || nextIndex === activeVisualIndex) return;
    onSelectVisual(nextIndex);
  };

  const handleScrollKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (visuals.length < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectBoundaryVisual(activeVisualIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectBoundaryVisual(activeVisualIndex - 1);
    }
  };

  const handlePreviewError = () => {
    if (preview.src !== visual.src && !failedPreview) setFailedPreview(true);
    else setFailedThumbnail(true);
  };

  const image = failedThumbnail ? null : (
    <img
      src={failedPreview ? visual.src : preview.src}
      alt={failedPreview ? visual.alt : preview.alt}
      width={failedPreview ? visual.width : preview.width}
      height={failedPreview ? visual.height : preview.height}
      loading="lazy"
      decoding="async"
      onError={handlePreviewError}
    />
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {cloneElement(children, {
          onPointerDown: (event: React.PointerEvent) => {
            lockBeforeOpen();
            children.props.onPointerDown?.(event);
          },
          onKeyDown: (event: React.KeyboardEvent) => {
            if (event.key === "Enter" || event.key === " ") lockBeforeOpen();
            children.props.onKeyDown?.(event);
          },
        })}
      </DialogTrigger>
      <DialogContent
        className={`project-preview-dialog project-preview-dialog-accent-${(index % 5) + 1}`}
        overlayClassName="project-preview-overlay"
        showDefaultClose={false}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          requestAnimationFrame(() => scrollRef.current?.focus({ preventScroll: true }));
        }}
      >
        <header className="project-preview-header">
          <div>
            <p className="project-preview-kicker">SCREENSHOT PREVIEW</p>
            <DialogTitle className="project-preview-title">
              PROJECT {String(index + 1).padStart(2, "0")} / {project.title}
            </DialogTitle>
          </div>
          <DialogClose asChild>
            <button type="button" className="project-preview-close" aria-label={`Close ${project.title} screenshot preview`}>
              <X size={20} aria-hidden="true" />
            </button>
          </DialogClose>
        </header>

        <div
          ref={scrollRef}
          className="project-preview-scroll"
          tabIndex={0}
          role="region"
          aria-label={`${project.title} full page screenshot`}
          onKeyDown={handleScrollKeyDown}
        >
          <p className="project-preview-scroll-label">FULL PAGE CAPTURE / SCROLL TO INSPECT</p>
          {image ?? <div className="project-preview-image-fallback">Preview image could not be loaded.</div>}
        </div>

        <footer className="project-preview-footer">
          <div className="project-preview-footer-copy">
            <p className="project-preview-footer-title">{project.title}</p>
            <DialogDescription className="project-preview-description">
              {project.oneLiner && project.verification.fields?.oneLiner === "verified" ? project.oneLiner : "Project details are being verified."}
            </DialogDescription>
            {visuals.length > 1 ? <p className="project-preview-counter" aria-live="polite">SCREENSHOT {number} / {total}</p> : null}
          </div>
          {visuals.length > 1 ? (
            <div className="project-preview-nav" aria-label={`${project.title} preview screenshots`}>
              <button type="button" className="project-preview-nav-button" aria-label={`Previous ${project.title} screenshot`} onClick={() => selectBoundaryVisual(activeVisualIndex - 1)} disabled={activeVisualIndex === 0}>
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              <button type="button" className="project-preview-nav-button" aria-label={`Next ${project.title} screenshot`} onClick={() => selectBoundaryVisual(activeVisualIndex + 1)} disabled={activeVisualIndex === visuals.length - 1}>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          ) : null}
          <div className="project-preview-actions">
            {liveLink ? <a className="button button-primary" href={liveLink.href} target="_blank" rel="noopener noreferrer">View live project <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
            {project.publication === "published" ? <Link className="button button-secondary" to={`/work/${project.slug}`}>Read case study <ArrowUpRight size={15} aria-hidden="true" /></Link> : null}
            {!liveLink && project.publication !== "published" ? <span className="project-preview-status">Live destination is still being verified.</span> : null}
          </div>
        </footer>
    </DialogContent>
  </Dialog>
  );
}
