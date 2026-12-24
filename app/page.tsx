import Image from "next/image";
import Script from "next/script";
import JoinButton from "@/components/JoinButton";
import Tilt from "@/components/Tilt";
import { site, type Product } from "@/lib/site";
import card from "@/public/products/nfc-card.webp";
import stickers from "@/public/products/nfc-stickers.webp";

const products: {
  id: Exclude<Product, "both">;
  name: string;
  line: string;
  small: string;
  image: typeof card;
  alt: string;
}[] = [
  {
    id: "card",
    name: "NFC Card",
    line: "Share everything in one tap.",
    small: "PVC card",
    image: card,
    alt: "Two blue NFC Co. cards",
  },
  {
    id: "stickers",
    name: "NFC Stickers",
    line: "Stick anywhere. Tap to open.",
    small: "Pack of 3",
    image: stickers,
    alt: "Three round white NFC Co. stickers with a blue ring, in front of their pack",
  },
];

export default function Home() {
  return (
    <main id="main">
      <h1 className="sr-only">NFC Co. NFC cards and stickers</h1>

      <section className="opening" aria-label="Opening">
        <div id="intro" role="img" aria-label="A blue NFC Co. box opens and shows NFC cards and stickers." />
        <a href="#products" className="scroll-down" aria-label="See the products">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
      </section>
      <Script src="/intro.js" strategy="afterInteractive" />

      <section id="products" className="products" aria-labelledby="products-title">
        <h2 id="products-title" className="h2 products-title">
          Technology should feel this simple.
        </h2>
        <ul className="product-grid">
          {products.map((p) => (
            <li key={p.id} className="product">
              <Tilt mask={p.image.src}>
                <Image
                  src={p.image}
                  alt={p.alt}
                  sizes="(max-width: 760px) 78vw, 380px"
                  className="product-img"
                  placeholder="empty"
                />
              </Tilt>
              <h3 className="h3">{p.name}</h3>
              <p className="product-line">{p.line}</p>
              <p className="product-meta">
                <span>{p.small}</span>
                <span aria-hidden="true">·</span>
                <span className="price">{site.prices[p.id] ?? "Price at launch"}</span>
              </p>
              <JoinButton product={p.id} />
            </li>
          ))}
        </ul>
        <p className="launch-note">Launching 1 January 2027</p>
      </section>
    </main>
  );
}
