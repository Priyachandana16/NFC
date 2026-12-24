import { countryNames } from "./countries";
import type { Product } from "./site";

export type WishlistInput = {
  name: string;
  email: string;
  dial: string;
  phone: string;
  country: string;
  product: string;
};

export type Field = "name" | "email" | "phone" | "country" | "product";
export type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Checks the form. Used in the browser for quick feedback and again on the server. */
export function validate(input: WishlistInput) {
  const errors: Errors = {};
  const name = String(input.name ?? "").trim().replace(/\s+/g, " ");
  const email = String(input.email ?? "").trim().toLowerCase();
  const dialRaw = String(input.dial ?? "").trim();
  const dial = "+" + dialRaw.replace(/\D/g, "");
  const digits = String(input.phone ?? "").replace(/[\s\-().]/g, "").replace(/^0+/, "");
  const country = String(input.country ?? "").trim();
  const product = String(input.product ?? "") as Product;

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Please use a shorter name.";

  if (!email) errors.email = "Please enter your email.";
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = "Please check your email.";

  const phone = dial + digits;
  if (!digits) errors.phone = "Please enter your phone number.";
  else if (!/^\+[1-9]\d{0,3}$/.test(dial)) errors.phone = "Please check the country code.";
  else if (!/^\d+$/.test(digits)) errors.phone = "Please use numbers only.";
  else if (dial === "+91" && !/^[6-9]\d{9}$/.test(digits)) errors.phone = "Please enter a 10 digit mobile number.";
  else if (!/^\+[1-9]\d{6,14}$/.test(phone)) errors.phone = "Please check your phone number.";

  if (!country || !countryNames.includes(country)) errors.country = "Please choose your country.";

  if (!["card", "stickers", "both"].includes(product)) errors.product = "Please choose a product.";

  const ok = Object.keys(errors).length === 0;
  return { ok, errors, data: { name, email, phone, country, product } };
}
