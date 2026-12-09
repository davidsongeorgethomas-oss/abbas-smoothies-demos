/** Real stills from Abbas' own reels: za shop, za crew, za first bite. */
const SHOP = [
  { src: "/media/img/real-counter.webp", alt: "Za counter at 531 Richmond St, wiz za Abbas sign" },
  { src: "/media/img/real-crew.webp", alt: "Abbas' crew member setting down a fresh Abbas Mix" },
  { src: "/media/img/real-bite.webp", alt: "A customer taking za first bite of a bistachio croffle" },
  { src: "/media/img/real-jar-art.webp", alt: "A jar being hand-drawn wiz marker before it is filled" },
];

export function ShopPhotos() {
  return (
    <section aria-labelledby="shop-h" className="bg-ink px-4 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <h2 id="shop-h" className="display text-[15vw] leading-[0.9] md:text-[8rem]">Zis is za shop.</h2>
          <p className="serif max-w-sm text-2xl text-bone/85 md:pb-3 md:text-3xl">Za counter, za crew, za first bite. Every jar is drawn on and filled right here.</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-4">
          {SHOP.map((p) => (
            <li key={p.src} className="group aspect-[4/5] overflow-hidden rounded-2xl bg-coal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
