// Everything the owner may still change lives here.
export const site = {
  name: "NFC Co.",
  title: "NFC Co. | NFC cards and stickers",
  description: "One tap shares everything. Launching 1 January 2027. Join the wishlist.",
  // Set NEXT_PUBLIC_SITE_URL in hosting once the domain is decided.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Snow on two buttons, a bow on the logo and a small snowman. Set to false when winter is over.
  winter: true as boolean,
  instagram: { handle: "@nfcco.in", url: "https://www.instagram.com/nfcco.in" },
  // Waiting for the owner. Leave empty and the footer simply hides it.
  // Example: { label: "hello@nfcco.in", href: "mailto:hello@nfcco.in" }
  contact: null as null | { label: string; href: string },
  // Waiting for the owner. Shown as "Price at launch" while null. Example: "₹299"
  prices: { card: null as null | string, stickers: null as null | string },
  // "Our story" section. Waiting for the owner: the whole section stays hidden while this is null.
  // Example: ["First short line.", "Second short line."]
  story: null as null | string[],
  // FAQ. Edit freely: the first one starts open.
  faq: [
    {
      q: "Will it work on my phone?",
      a: "iPhone XS, XR and newer: just tap. Most Android phones with NFC work too, once NFC is switched on.",
    },
    { q: "Does the other person need an app?", a: "No. Just their phone." },
    { q: "Does it need charging?", a: "Never. The phone powers it when you tap." },
    {
      q: "Where can I stick the stickers?",
      a: "On most smooth, clean surfaces. Not directly on metal, because metal blocks the signal.",
    },
    {
      q: "What is the difference between the card and the stickers?",
      a: "Carry the card to share your details. Stick the stickers where people should tap.",
    },
    { q: "When can I order?", a: "From 1 January 2027. The wishlist hears first." },
    { q: "How much will it cost?", a: "Prices will be shown at launch." },
  ],
};

export type Product = "card" | "stickers" | "both";

export const productLabel: Record<Product, string> = {
  card: "NFC Card",
  stickers: "NFC Stickers",
  both: "Both",
};
