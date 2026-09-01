import type { PropsWithChildren, ReactNode } from "react";

type EditorialFrameProps = PropsWithChildren<{
  label?: string;
  annotation?: string;
  className?: string;
  aside?: ReactNode;
}>;

export function EditorialFrame({ label, annotation, className = "", aside, children }: EditorialFrameProps) {
  return (
    <section className={`editorial-frame ${className}`}>
      {(label || annotation || aside) && (
        <div className="frame-meta">
          <div className="frame-meta-left">
            {label && <span className="frame-label">{label}</span>}
            {annotation && <span className="annotation">{annotation}</span>}
          </div>
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}
