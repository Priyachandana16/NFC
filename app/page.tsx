import Image from "next/image";
import Script from "next/script";
import JoinButton from "@/components/JoinButton";
import Icon, { type IconName } from "@/components/Icon";
import Reveal from "@/components/Reveal";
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

const steps = [
  { title: "Choose", line: "Pick what it opens." },
  { title: "Tap", line: "Hold a phone near it." },
  { title: "Done", line: "It opens on the screen." },
];

const opens: { label: string; icon: IconName }[] = [
  { label: "Contact", icon: "user" },
  { label: "WhatsApp", icon: "chat" },
  { label: "Instagram", icon: "instagram" },
  { label: "Google reviews", icon: "star" },
  { label: "Menu", icon: "menu" },
  { label: "Playlist", icon: "music" },
];

const inside: { label: string; icon: IconName }[] = [
  { label: "No app to tap", icon: "phone-tap" },
  { label: "No battery", icon: "battery" },
  { label: "No charging", icon: "plug" },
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

      <section id="how" className="section" aria-labelledby="how-title">
        <div className="wrap" data-reveal>
          <h2 id="how-title" className="h2 section-title">One tap. That&apos;s it.</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="opens-title">
        <div className="wrap" data-reveal>
          <h2 id="opens-title" className="h2 section-title">What will yours open?</h2>
          <ul className="tiles">
            {opens.map((t) => (
              <li key={t.label} className="tile">
                <Icon name={t.icon} size={26} />
                <span>{t.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="inside-title">
        <div className="wrap" data-reveal>
          <h2 id="inside-title" className="h2 section-title">Small chip. Nothing else needed.</h2>
          <ul className="points">
            {inside.map((p) => (
              <li key={p.label} className="point">
                <span className="point-icon"><Icon name={p.icon} /></span>
                <span>{p.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {site.story && (
        <section className="section section-soft" aria-labelledby="story-title">
          <div className="wrap wrap-narrow" data-reveal>
            <h2 id="story-title" className="h2 section-title">Before we sold a single card.</h2>
            <div className="story">
              {site.story.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="faq" className={`section ${site.story ? "" : "section-soft"}`} aria-labelledby="faq-title">
        <div className="wrap wrap-narrow" data-reveal>
          <h2 id="faq-title" className="h2 section-title">Questions, answered.</h2>
          <div className="faq">
            {site.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <span>{f.q}</span>
                  <svg className="faq-mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`section last-call ${site.story ? "section-soft" : ""}`} aria-labelledby="last-title">
        <div className="wrap" data-reveal>
          <h2 id="last-title" className="h2 last-title">One tap. Everything shared.</h2>
          <p className="last-line">Launching 1 January 2027.</p>
          <JoinButton />
        </div>
      </section>
      <Reveal />
    </main>
  );
}
