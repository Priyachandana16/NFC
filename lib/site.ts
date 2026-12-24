// Everything the owner may still change lives here.
export const site = {
  name: "NFC Co.",
  title: "NFC Co. | NFC cards and stickers",
  description: "One tap shares everything. Launching 1 January 2027. Join the wishlist.",
  // Set NEXT_PUBLIC_SITE_URL in hosting once the domain is decided.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  instagram: { handle: "@nfcco.in", url: "https://www.instagram.com/nfcco.in" },
  // Waiting for the owner. Leave empty and the footer simply hides it.
  // Example: { label: "hello@nfcco.in", href: "mailto:hello@nfcco.in" }
  contact: null as null | { label: string; href: string },
  // Waiting for the owner. Shown as "Price at launch" while null. Example: "₹299"
  prices: { card: null as null | string, stickers: null as null | string },
};

export type Product = "card" | "stickers" | "both";

export const productLabel: Record<Product, string> = {
  card: "NFC Card",
  stickers: "NFC Stickers",
  both: "Both",
};
