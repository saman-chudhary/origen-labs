import Stripe from "stripe";

// Reads STRIPE_SECRET_KEY from the environment at request time so the app
// can still build without the key set (e.g. during CI or before you've
// added your own Stripe account).
export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Add it to .env.local (see .env.example)."
    );
  }
  return new Stripe(key, { apiVersion: "2024-06-20" });
}
