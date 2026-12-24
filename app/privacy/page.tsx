import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy | NFC Co.",
  description: "What NFC Co. collects on the wishlist, why, and how to ask us to delete it.",
};

export default function Privacy() {
  return (
    <main id="main" className="legal">
      <h1>Privacy policy</h1>
      <p className="updated">Last updated: December 2026</p>

      <h2>What we collect</h2>
      <p>When you join the wishlist: your name, email, phone number, country, the product you chose, and the date.</p>

      <h2>Why</h2>
      <p>Only to tell you when NFC Co. launches and to contact you about our products. We do not sell or share your details.</p>

      <h2>Where it is kept</h2>
      <p>
        In a private database (Supabase, hosted in Mumbai, India). Only NFC Co. can see it. This website uses no
        tracking or advertising cookies.
      </p>

      <h2>How long</h2>
      <p>Until you ask us to delete it, or when we no longer need it for the launch.</p>

      <h2>Delete or see your details</h2>
      <p>
        Send us a message on Instagram at{" "}
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
          {site.instagram.handle}
        </a>
        {site.contact && (
          <>
            {" "}or write to <a href={site.contact.href}>{site.contact.label}</a>
          </>
        )}
        . Tell us the email you used and we will delete your details.
      </p>

      <p style={{ marginTop: 40 }}>
        <a href="/">Back to NFC Co.</a>
      </p>
    </main>
  );
}
