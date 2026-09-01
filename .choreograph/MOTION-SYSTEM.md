# Motion system

GSAP owns authored reveal timelines. Lenis is the sole scroll normalizer and is driven by one GSAP ticker; there is no pinning or scroll hijacking. Motion changes opacity/transform only, is cleaned up on unmount, and is skipped entirely for reduced-motion users.
