"use client";

import type { Product } from "@/lib/site";

export const OPEN_EVENT = "wishlist:open";

/** Every "Join the wishlist" button. Opens the wishlist window with the product already chosen. */
export default function JoinButton({
  product,
  variant = "blue",
  className = "",
}: {
  product?: Product;
  variant?: "blue" | "navy";
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`btn btn-${variant} ${className}`}
      aria-haspopup="dialog"
      onClick={(e) =>
        window.dispatchEvent(
          new CustomEvent(OPEN_EVENT, { detail: { product, from: e.currentTarget } })
        )
      }
    >
      <span>Join the wishlist</span>
    </button>
  );
}
