"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { countries } from "@/lib/countries";
import { productLabel, type Product } from "@/lib/site";
import { validate, type Errors, type Field } from "@/lib/validate";
import { OPEN_EVENT } from "./JoinButton";
import LogoDrop from "./LogoDrop";

type Status = "idle" | "sending" | "done";

const empty = { name: "", email: "", dial: "+91", phone: "", country: "India", product: "" as Product | "" };

export default function Wishlist() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(empty);
  const [fixedProduct, setFixedProduct] = useState<Product | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const dialTouched = useRef(false);
  const statusRef = useRef<Status>("idle");
  useEffect(() => {
    statusRef.current = status;
  }, [status]);
  const id = useId();

  const open = useCallback((product?: Product, from?: HTMLElement) => {
    opener.current = from ?? (document.activeElement as HTMLElement);
    if (statusRef.current === "done") {
      dialTouched.current = false;
      setValues({ ...empty, product: product ?? "" });
      setStatus("idle");
    } else {
      // Keep what they typed before; only the product follows the button used.
      setValues((v) => ({ ...v, product: product ?? "" }));
    }
    setFixedProduct(product ?? null);
    setErrors({});
    setMessage("");
    dialog.current?.showModal();
    document.documentElement.classList.add("modal-open");
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent).detail ?? {};
      open(d.product, d.from);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [open]);

  const close = () => dialog.current?.close();
  const onClose = () => {
    document.documentElement.classList.remove("modal-open");
    opener.current?.focus?.();
  };

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    setValues((v) => {
      const next = { ...v, [key]: value };
      if (key === "country" && !dialTouched.current) {
        const dial = countries.find((c) => c.name === value)?.dial;
        if (dial) next.dial = dial;
      }
      return next;
    });
    if (key === "dial") dialTouched.current = true;
    const field = (key === "dial" ? "phone" : key) as Field;
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const focusFirstError = (errs: Errors) => {
    const order: Field[] = ["name", "email", "phone", "country", "product"];
    const first = order.find((f) => errs[f]);
    if (first) form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const check = validate(values);
    setErrors(check.errors);
    setMessage("");
    if (!check.ok) {
      focusFirstError(check.errors);
      return;
    }
    setStatus("sending");
    // Clear the trap after reading it, so a real person's second try always goes through.
    const box = form.current?.elements.namedItem("extra_tick") as HTMLInputElement | null;
    const trap = box?.checked ?? false;
    if (box) box.checked = false;
    try {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, trap }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("done");
        return;
      }
      if (data.errors) {
        setErrors(data.errors);
        focusFirstError(data.errors);
      }
      // Already on the list (409): the line under the email says it all.
      if (res.status !== 409) setMessage(data.error || "Something went wrong. Please try again.");
    } catch {
      setMessage("Could not send. Please check your connection and try again.");
    }
    setStatus("idle");
  }

  const err = (f: Field) =>
    errors[f] ? (
      <p className="field-error" id={`${id}-${f}-error`}>
        {errors[f]}
      </p>
    ) : null;
  const aria = (f: Field) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `${id}-${f}-error` : undefined,
    "data-field": f,
  });

  return (
    <dialog
      ref={dialog}
      className="wishlist"
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) close(); // click on the dimmed area
      }}
    >
      <div className="wishlist-inner">
        <button type="button" className="wishlist-close" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {status === "done" ? (
          <div className="wishlist-done" role="status">
            <LogoDrop />
            <h2 id={`${id}-title`} className="h2">You&apos;re on the list!</h2>
            <p>Thank you for being one of our first customers. We&apos;ll notify you once we launch.</p>
            <button type="button" className="btn btn-blue" onClick={close} autoFocus>
              <span>Done</span>
            </button>
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate>
            <h2 id={`${id}-title`} className="h2">Join the wishlist</h2>
            <p className="wishlist-sub">
              {fixedProduct ? `For ${productLabel[fixedProduct]}` : "Be first when we launch."}
            </p>

            <div className="field">
              <label htmlFor={`${id}-name`}>Name</label>
              <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={100}
                value={values.name} onChange={set("name")} {...aria("name")} />
              {err("name")}
            </div>

            <div className="field">
              <label htmlFor={`${id}-email`}>Email</label>
              <input id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email"
                required maxLength={254} value={values.email} onChange={set("email")} {...aria("email")} />
              {err("email")}
            </div>

            <div className="field">
              <label htmlFor={`${id}-phone`}>Phone</label>
              <div className="phone">
                <input className="dial" aria-label="Country code" name="dial" inputMode="tel" autoComplete="tel-country-code"
                  maxLength={5} value={values.dial} onChange={set("dial")}
                  aria-invalid={errors.phone ? true : undefined} />
                <input id={`${id}-phone`} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national"
                  required maxLength={16} value={values.phone} onChange={set("phone")} {...aria("phone")} />
              </div>
              {err("phone")}
            </div>

            <div className="field">
              <label htmlFor={`${id}-country`}>Country</label>
              <select id={`${id}-country`} name="country" autoComplete="country-name" required
                value={values.country} onChange={set("country")} {...aria("country")}>
                {countries.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
              {err("country")}
            </div>

            {!fixedProduct && (
              <fieldset className={`field choice${errors.product ? " invalid" : ""}`} aria-describedby={errors.product ? `${id}-product-error` : undefined}>
                <legend>I&apos;m interested in</legend>
                <div className="choice-row">
                  {(["card", "stickers", "both"] as Product[]).map((p, i) => (
                    <label key={p} className="choice-pill">
                      <input type="radio" name="product" value={p} checked={values.product === p}
                        onChange={set("product")} required
                        {...(i === 0 ? { "data-field": "product" } : {})} />
                      <span>{p === "card" ? "Card" : p === "stickers" ? "Stickers" : "Both"}</span>
                    </label>
                  ))}
                </div>
                {err("product")}
              </fieldset>
            )}

            {/* Trap for bots. Hidden from people and screen readers. A tick box, because browsers autofill text boxes. */}
            <div className="trap" aria-hidden="true">
              <label>
                Leave this unticked <input type="checkbox" name="extra_tick" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {message && (
              <p className="form-error" role="alert">
                {message}
              </p>
            )}

            <button type="submit" className="btn btn-solid btn-wide" disabled={status === "sending"} aria-busy={status === "sending"}>
              <span>{status === "sending" ? "Sending…" : "Join the wishlist"}</span>
            </button>

            <p className="fineprint">
              We&apos;ll use this only to contact you about NFC Co. <a href="/privacy">Privacy policy</a>
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
