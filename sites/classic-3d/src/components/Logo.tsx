// The real Abbas' badge, cut from their own poster artwork.
export function Logo({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={invert ? "/media/img/logo-white.png" : "/media/img/logo-badge.png"}
      alt="Abbas Legendary Smoothies"
      className={className}
    />
  );
}
