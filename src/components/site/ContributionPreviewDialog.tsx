import { cloneElement, useEffect, useRef, useState, type ReactElement } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Contribution } from "@/content/types";
import { getContributionEmbed, getContributionPreviewKind, getContributionPreviewVisual, getVerifiedContributionLinks } from "@/lib/content";

type ContributionPreviewDialogProps = {
  contribution: Contribution;
  index: number;
  children: ReactElement;
};

const contributionLabels: Record<Contribution["type"], string> = {
  tutorial: "TUTORIAL",
  review: "REVIEW",
  "build-log": "BUILD LOG",
  game: "GAME",
};

export function ContributionPreviewDialog({ contribution, index, children }: ContributionPreviewDialogProps) {
  const [open, setOpen] = useState(false);
  const [failedPreview, setFailedPreview] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const visual = getContributionPreviewVisual(contribution);
  const embed = getContributionEmbed(contribution);
  const previewKind = getContributionPreviewKind(contribution);
  const links = getVerifiedContributionLinks(contribution);

  const previewCopy = {
    embed: { kicker: "EMBEDDED PREVIEW", label: "LIVE WIDGET ABOVE / CAPTURE BELOW" },
    "post-media": { kicker: "POST MEDIA", label: "ATTACHED POST MEDIA" },
    "page-capture": { kicker: "PAGE CAPTURE", label: "FULL PAGE CAPTURE / SCROLL TO INSPECT" },
  }[previewKind];

  useEffect(() => {
    setFailedPreview(false);
  }, [visual?.src]);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "contribution-preview", locked: true, scrollY: window.scrollY } }));
    return () => {
      window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "contribution-preview", locked: false } }));
    };
  }, [open]);

  useEffect(() => {
    if (open && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [open]);

  const lockBeforeOpen = () => {
    window.dispatchEvent(new CustomEvent("endy:scroll-lock", { detail: { key: "contribution-preview", locked: true, scrollY: window.scrollY } }));
  };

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
        className={`project-preview-dialog contribution-preview-dialog project-preview-dialog-accent-${(index % 5) + 1}`}
        overlayClassName="project-preview-overlay"
        showDefaultClose={false}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          requestAnimationFrame(() => scrollRef.current?.focus({ preventScroll: true }));
        }}
      >
        <header className="project-preview-header">
          <div>
            <p className="project-preview-kicker">{previewCopy.kicker}</p>
            <DialogTitle className="project-preview-title">
              {contributionLabels[contribution.type]} {String(index + 1).padStart(2, "0")} / {contribution.title}
            </DialogTitle>
          </div>
          <DialogClose asChild>
            <button type="button" className="project-preview-close" aria-label={`Close ${contribution.title} preview`}>
              <X size={20} aria-hidden="true" />
            </button>
          </DialogClose>
        </header>

        <div
          ref={scrollRef}
          className="project-preview-scroll contribution-preview-scroll"
          tabIndex={0}
          role="region"
          aria-label={`${contribution.title} preview`}
        >
          <p className="project-preview-scroll-label">{previewCopy.label}</p>

          {embed ? (
            <figure className="contribution-embed">
              <figcaption>{embed.provider} widget / interactive embed</figcaption>
              <iframe
                src={embed.src}
                title={embed.title}
                width={embed.width}
                height={embed.height}
                loading="lazy"
                allow="fullscreen"
              />
              <a className="contribution-embed-link" href={embed.href} target="_blank" rel="noopener noreferrer">
                Open the game page <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </figure>
          ) : null}

          {visual ? (
            failedPreview ? (
              <div className="project-preview-image-fallback">Preview image could not be loaded.</div>
            ) : (
              <img
                src={visual.src}
                alt={visual.alt}
                width={visual.width}
                height={visual.height}
                loading="lazy"
                decoding="async"
                onError={() => setFailedPreview(true)}
              />
            )
          ) : (
            <div className="project-preview-image-fallback">Preview image is being prepared.</div>
          )}
        </div>

        <footer className="project-preview-footer">
          <div className="project-preview-footer-copy">
            <p className="project-preview-footer-title">{contribution.title}</p>
            <DialogDescription className="project-preview-description">{contribution.summary}</DialogDescription>
          </div>
          <div className="project-preview-actions">
            {links.map((link, linkIndex) => (
              <a
                key={link.href}
                className={`button ${linkIndex === 0 && link.kind === "game" ? "button-primary" : "button-secondary"}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </footer>
      </DialogContent>
    </Dialog>
  );
}
