/** Real stills from Abbas' own reels: za shop, za crew, za first bite. */
const SHOP = [
  { src: "/media/img/real-counter.webp", alt: "Za counter at 531 Richmond St, wiz za Abbas sign" },
  { src: "/media/img/real-crew.webp", alt: "Abbas' crew member setting down a fresh Abbas Mix" },
  { src: "/media/img/real-bite.webp", alt: "A customer taking za first bite of a bistachio croffle" },
  { src: "/media/img/real-jar-art.webp", alt: "A jar being hand-drawn wiz marker before it is filled" },
];

export function ShopPhotos() {
  return (
    <section aria-labelledby="shop-h" className="border-t-[3px] border-double border-ink bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <h2 id="shop-h" className="font-display text-6xl md:text-8xl">Zis is za shop.</h2>
          <p className="font-display max-w-sm text-2xl italic md:pb-3">Za counter, za crew, za first bite. Every jar is drawn on and filled right here.</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {SHOP.map((p) => (
            <li key={p.src} className="group aspect-[4/5] overflow-hidden border-[1.5px] border-ink bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
