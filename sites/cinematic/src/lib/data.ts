// Single source of truth for brand content.
// Prices, phone and delivery links are still to come from the owner.

export const BRAND = {
  name: "Abbas' Smoothies",
  tagline: "Every Community Deserves Legendary Smoozies",
  instagram: "https://www.instagram.com/abbassmoothies/",
  instagramHandle: "@abbassmoothies",
  shelbys: "https://shelbys.ca/",
  email: "AbbasSmoothie@gmail.com",
  // Unconfirmed: (519) 931-2161 vs (226) 667-5569. Set this once the owner confirms.
  phone: null as null | { display: string; tel: string },
  address: {
    street: "531 Richmond St",
    city: "London",
    region: "ON",
    postal: "N6A 3E8",
    country: "CA",
  },
  mapsQuery: "531 Richmond St, London, ON N6A 3E8",
  // Delivery links still to come. Leave url null until the owner shares them.
  delivery: [
    { name: "Uber Eats", url: null as string | null },
    { name: "DoorDash", url: null as string | null },
    { name: "SkipTheDishes", url: null as string | null },
  ],
};

export const PRICE_PLACEHOLDER = "$ —";

/** Hours in 24h minutes. close > 1440 means it runs past midnight. 0 = Sunday. */
export const HOURS: { day: string; short: string; open: number; close: number }[] = [
  { day: "Sunday", short: "Sun", open: 14 * 60, close: 24 * 60 },
  { day: "Monday", short: "Mon", open: 16 * 60 + 30, close: 24 * 60 },
  { day: "Tuesday", short: "Tue", open: 16 * 60 + 30, close: 24 * 60 },
  { day: "Wednesday", short: "Wed", open: 16 * 60 + 30, close: 24 * 60 },
  { day: "Thursday", short: "Thu", open: 16 * 60 + 30, close: 26 * 60 },
  { day: "Friday", short: "Fri", open: 16 * 60 + 30, close: 26 * 60 },
  { day: "Saturday", short: "Sat", open: 14 * 60, close: 26 * 60 },
];

export function fmtTime(min: number) {
  const m = min % 1440;
  if (m === 0) return "12:00 am";
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  const ampm = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mm} ${ampm}`;
}

/** Flavours that drive the hero jar. Colours are [top, middle, bottom]. */
export const FLAVOURS = [
  {
    key: "mango",
    word: "MANGO",
    title: "Abbas loves his mangoes!",
    sub: "Fresh mango, blended thick. Za best in za west, my friend.",
    bg: "#FFB21A",
    bgDeep: "#F08A00",
    ink: "#2A1600",
    layers: ["#FFB000", "#FFF3D6", "#FF8A00"],
  },
  {
    key: "dragon",
    word: "DRAGON",
    title: "Zis guy is out of control.",
    sub: "Dragonfruit on top, ice cream in za middle, mango at za bottom.",
    bg: "#FF3FA4",
    bgDeep: "#C8006E",
    ink: "#2B0018",
    layers: ["#E0157A", "#FFF3D6", "#FFA200"],
  },
  {
    key: "strawberry",
    word: "STRAWBERRY",
    title: "You won't want to put zis one down.",
    sub: "Strawberry, mango and vanilla. Fifty fifty, one hundred berfect.",
    bg: "#FF5A5F",
    bgDeep: "#D7263D",
    ink: "#2B0008",
    layers: ["#E3263C", "#FFF3D6", "#FF9F1C"],
  },
  {
    key: "bistachio",
    word: "BISTACHIO",
    title: "And his favourite nut is… ZA BISTACHIO.",
    sub: "Premium pistachios, cream and house-made drizzle. It runs thick.",
    bg: "#A6CF5B",
    bgDeep: "#6E9E2B",
    ink: "#142300",
    layers: ["#9CC65A", "#F4F0D6", "#7FAE3E"],
  },
] as const;

export type Flavour = (typeof FLAVOURS)[number];

export type MenuItem = { name: string; desc?: string; quote?: string; colors?: [string, string, string] };
export type MenuCategory = { id: string; label: string; blurb: string; items: MenuItem[] };

const V = "#FFF3D6"; // vanilla
const MANGO = "#FFA800";
const DRAGON = "#E0157A";
const STRAW = "#E3263C";

export const MENU: MenuCategory[] = [
  {
    id: "favourite",
    label: "Abbas Favourite",
    blurb: "Fifty fifty. Two flavours, one jar, zero regrets.",
    items: [
      { name: "Mango Dragon", desc: "Mango meets dragonfruit, layered half and half.", colors: [DRAGON, DRAGON, MANGO] },
      { name: "Mango Strawberry", desc: "Sweet mango on strawberry, split down za middle.", colors: [STRAW, STRAW, MANGO] },
      { name: "Mango Vanilla", desc: "Mango and creamy vanilla. A classic, my friend.", colors: [MANGO, V, MANGO] },
      { name: "Abbas Mango Chunks", desc: "Freshly sliced mango shunks.", quote: "Abbas loves his mangoes!", colors: [MANGO, "#FFC43D", MANGO] },
      { name: "Abbas Mix", desc: "Fresh mango, strawberry and vanilla ice cream.", quote: "Za best in za west!", colors: [STRAW, V, MANGO] },
      { name: "Raspberry Hibiscus Iced Tea", desc: "Bright, tart and cold as ice.", colors: ["#C2185B", "#E04880", "#C2185B"] },
    ],
  },
  {
    id: "shakes",
    label: "Za Shakes",
    blurb: "It runs thick. Only 3abeets use a sboon.",
    items: [
      { name: "Bistachio", desc: "Premium pistachios, milk, cream and house-made pistachio drizzle.", colors: ["#9CC65A", "#E9F0C8", "#9CC65A"] },
      { name: "Lotus Biscoff", desc: "Biscoff cookies, milk, cream and Lotus drizzle.", colors: ["#B9732E", "#F1D9B5", "#B9732E"] },
      { name: "Cookies & Cream", desc: "Oreo chunks, chocolate sauce and Oreo drizzle.", colors: ["#2A2420", "#ECE6DC", "#2A2420"] },
      { name: "Red Velvet", desc: "Raspberry syrup, chocolate, cream and a red velvet swirl.", quote: "Don't be 3abeet.", colors: ["#A3122A", "#F6E3DE", "#A3122A"] },
    ],
  },
  {
    id: "icecream",
    label: "Ice Cream in Za Middle",
    blurb: "Fruit on top, fruit on za bottom, ice cream in za middle. Genius.",
    items: [
      { name: "Dragon", desc: "Dragonfruit with vanilla ice cream in za middle.", colors: [DRAGON, V, DRAGON] },
      { name: "Strawberry Mango", desc: "Strawberry on top, mango below, ice cream between.", colors: [STRAW, V, MANGO] },
      { name: "Strawberry Dragon", desc: "Strawberry and dragonfruit with a vanilla centre.", colors: [STRAW, V, DRAGON] },
      { name: "Mango", desc: "Mango, ice cream, mango.", quote: "Zis guy is out of control.", colors: [MANGO, V, MANGO] },
    ],
  },
  {
    id: "teas",
    label: "Herbal Jasmine Iced Teas",
    blurb: "Abbas' herbal jasmine iced teas. Light, cold, late-night ready.",
    items: [
      { name: "Beach (Peach)", desc: "Jasmine iced tea with peach. Say it wiz us: beach.", colors: ["#FFB37A", "#FFD2A8", "#FFB37A"] },
      { name: "Kiwi", desc: "Jasmine iced tea with kiwi.", colors: ["#8CC63F", "#C8E59A", "#8CC63F"] },
      { name: "Passionfruit", desc: "Jasmine iced tea with passionfruit.", colors: ["#F7B500", "#FFD966", "#F7B500"] },
    ],
  },
  {
    id: "classic-croffles",
    label: "Classic Croffles",
    blurb: "Croissant, pressed like a waffle. Crispy outside, buttery inside.",
    items: [
      { name: "Plain", desc: "Just za croffle. Golden and buttery." },
      { name: "Icing Sugar", desc: "Dusted wiz icing sugar." },
      { name: "Cinnamon", desc: "Warm cinnamon sugar." },
    ],
  },
  {
    id: "signature-croffles",
    label: "Signature Croffles",
    blurb: "Loaded up. Abbas does not do small.",
    items: [
      { name: "Bistachio", desc: "Pistachio cream and crushed bistachio." },
      { name: "Chocolate Flake", desc: "Chocolate drizzle and chocolate flakes." },
      { name: "Oreo", desc: "Oreo crumble and cream." },
      { name: "Lotus Biscoff", desc: "Biscoff spread and cookie crumb." },
      { name: "Brownie", desc: "Brownie pieces and chocolate sauce." },
      { name: "Nutella", desc: "Nutella. Lots of it." },
      { name: "Reese's", desc: "Peanut butter and Reese's pieces." },
      { name: "Salted Caramel", desc: "Salted caramel drizzle." },
    ],
  },
  {
    id: "cheesecake-croffles",
    label: "Cheesecake Croffles",
    blurb: "Cheesecake on a croffle. Yes, really.",
    items: [
      { name: "Lotus Biscoff", desc: "Biscoff cheesecake on a croffle." },
      { name: "Strawberry", desc: "Strawberry cheesecake on a croffle." },
      { name: "Pistachio", desc: "Pistachio cheesecake on a croffle." },
      { name: "Oreo", desc: "Oreo cheesecake on a croffle." },
    ],
  },
];

export const SIGNATURES: (MenuItem & { bg: string })[] = [
  { name: "Abbas' Mix", desc: "Fresh mango, strawberry and vanilla ice cream.", quote: "Za best in za west!", colors: [STRAW, V, MANGO], bg: "#FFE1D6" },
  { name: "Mango Chunks", desc: "Freshly sliced mango shunks. Abbas loves his mangoes.", quote: "Abbas loves his mangoes!", colors: [MANGO, "#FFC43D", MANGO], bg: "#FFE9B8" },
  { name: "Dragonfruit Pineapple Chunks", desc: "Dragonfruit and pineapple, cut thick.", quote: "You won't want to put zis one down.", colors: [DRAGON, "#FFD43B", DRAGON], bg: "#FFD3EA" },
  { name: "Mango Chunks & Vanilla", desc: "Mango shunks over vanilla ice cream.", quote: "Zis guy is out of control.", colors: [MANGO, V, MANGO], bg: "#FFF0C9" },
  { name: "Mango Dragon", desc: "Fifty fifty: mango meets dragonfruit.", quote: "Abbas is genius!", colors: [DRAGON, V, MANGO], bg: "#FFDCEB" },
  { name: "Raspberry Hibiscus Iced Tea", desc: "Bright, tart and very cold.", colors: ["#C2185B", "#E04880", "#C2185B"], bg: "#F9D6E4" },
];

export const CROFFLE_TOPPINGS = [
  { key: "bistachio", name: "Bistachio", drizzle: "#8DB84A", bits: ["#7BA63A", "#C9DD8F"], line: "Za Bistachio. Obviously." },
  { key: "nutella", name: "Nutella", drizzle: "#4A2614", bits: ["#5B3018", "#8A5230"], line: "Nutella. Lots of it, my friend." },
  { key: "lotus", name: "Lotus Biscoff", drizzle: "#B9732E", bits: ["#C88A45", "#9A5E22"], line: "Biscoff crumb on biscoff spread." },
  { key: "oreo", name: "Oreo", drizzle: "#F3EEE6", bits: ["#1E1A18", "#2C2522"], line: "Oreo crumble. Cookies, then cream." },
  { key: "caramel", name: "Salted Caramel", drizzle: "#D98A2B", bits: ["#F4E9D2", "#E8A64A"], line: "Salty, sweet, berfect." },
  { key: "strawberry", name: "Strawberry Cheesecake", drizzle: "#E3263C", bits: ["#FF5A6B", "#FFF1E6"], line: "Cheesecake. On a croffle. Yes." },
] as const;

/* ------------------------------ v2 cinematic ------------------------------ */

export type Featured = {
  id: string;
  name: string;
  tag: string;
  desc: string;
  img: string;
  price?: string; // only when we actually know it
  note?: string;
  pos?: string; // object-position to frame the product
  cutout?: boolean; // studio cut-out on transparent background
};

// Real items seen on @abbassmoothies. Prices only where they published one.
export const FEATURED: Featured[] = [
  {
    id: "feat:abbas-mix",
    name: "Za Abbas Mix",
    tag: "Signature",
    desc: "Mango chunks, creamy mango, creamy strawberry, sour strawberry. Za best in za west.",
    img: "/media/img/mix-table.webp",
    pos: "50% 62%",
  },
  {
    id: "feat:strawberry-vanilla",
    name: "Strawberry Vanilla",
    tag: "Fifty fifty",
    desc: "Strawberry on za bottom, real vanilla on top. Simple. Berfect.",
    img: "/media/cut/jar-strawberry-vanilla.webp",
    cutout: true,
  },
  {
    id: "feat:tornado",
    name: "Tornado Smoozie",
    tag: "New",
    desc: "Dragon Bineabble or Strawberry, swirled wiz blue. Zis one spins.",
    img: "/media/cut/jar-tornado.webp",
    cutout: true,
  },
  {
    id: "feat:bistachio-shake",
    name: "Bistachio Milkshake",
    tag: "Za shakes",
    desc: "Premium pistachios, milk, cream and house-made pistachio drizzle.",
    img: "/media/img/bistachio-outdoor.webp",
  },
  {
    id: "feat:mango-dragon",
    name: "Mango Dragon",
    tag: "Ice cream in za middle",
    desc: "Dragonfruit, vanilla ice cream in za middle, mango at za bottom.",
    img: "/media/img/lineup.webp",
  },
  {
    id: "feat:carrot-cake",
    name: "Biscuit Crème Carrot Cake",
    tag: "New",
    desc: "Layered carrot cake, biscuit crème drizzle and crunchy topping.",
    img: "/media/img/carrot-cake.webp",
    pos: "50% 80%",
    price: "$5.99",
    note: "+ tax · 450–550 cals · may contain nuts",
  },
  {
    id: "crepes:Large Mix with Strawberries",
    name: "Za Crepe Mix",
    tag: "Sharing plate",
    desc: "Crepes under chocolate, caramel and bistachio drizzle, crowned wiz strawberries. His replies are dry. Our mix is not.",
    img: "/media/cut/crepe-large-mix.webp",
    cutout: true,
  },
  {
    id: "signature-croffles:Brownie",
    name: "Brownie Croffle",
    tag: "Signature croffle",
    desc: "Chocolate drizzle, brownie shunks and white chocolate, on a croissant pressed crispy.",
    img: "/media/img/croffle-nutella.webp",
    pos: "50% 55%",
  },
  {
    id: "shakes:Lotus Biscoff",
    name: "Lotus Biscoff Shake",
    tag: "Za shakes",
    desc: "Biscoff cookies, milk, cream and Lotus drizzle.",
    img: "/media/cut/jar-biscoff.webp",
    cutout: true,
  },
  {
    id: "hot:Karak",
    name: "Karak",
    tag: "Hot drinks",
    desc: "Spiced, milky karak tea for za late nights.",
    img: "/media/cut/karak.webp",
    cutout: true,
  },
  {
    id: "crepes:Nutella & White Chocolate",
    name: "Nutella & White Chocolate Crepe",
    tag: "Crepes",
    desc: "Folded crepe under Nutella and white chocolate drizzle.",
    img: "/media/cut/crepe-nutella.webp",
    cutout: true,
  },
  {
    id: "signature-croffles:Bistachio",
    name: "Bistachio Croffle",
    tag: "Signature croffle",
    desc: "Pistachio cream, white drizzle and crushed bistachio.",
    img: "/media/img/croffle-pistachio.webp",
  },
];

export type Chapter = { from: number; to: number; n: string; title: string; line: string };

export const MIX_CHAPTERS: Chapter[] = [
  { from: 0, to: 10, n: "00", title: "Zis is za Abbas Mix", line: "Four layers. One jar. Built in front of you." },
  { from: 11, to: 35, n: "01", title: "Mango chunks", line: "Freshly sliced mango shunks go in first." },
  { from: 36, to: 58, n: "02", title: "Creamy mango", line: "Thick, smooth, poured slow." },
  { from: 59, to: 75, n: "03", title: "Creamy strawberry", line: "Ze sweet layer. Ze pretty one." },
  { from: 76, to: 100, n: "04", title: "Sour strawberry", line: "A little tang on top. Trust Abbas." },
  { from: 101, to: 138, n: "05", title: "Enjoy, my friends", line: "Lid on. No sboon needed." },
];

export const CROFFLE_CHAPTERS: Chapter[] = [
  { from: 0, to: 29, n: "I", title: "Chocolate, poured slow", line: "Over a croissant pressed in za waffle iron." },
  { from: 30, to: 58, n: "II", title: "Brownie shunks", line: "Then white chocolate, dropped by hand." },
  { from: 59, to: 78, n: "III", title: "Za Bistachio one", line: "Pistachio cream, white drizzle, crushed bistachio." },
  { from: 79, to: 85, n: "IV", title: "Pick your croffle", line: "Fifteen ways. All of zem legendary." },
];
