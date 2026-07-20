# Origen Labs

A Next.js 14 (App Router) + TypeScript + Tailwind rebuild of the Youth Engine Labs
site under a new brand: **Origen Labs**, a deep green + gold longevity-science
identity, with a working cart and Stripe checkout.

## Stack
- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** for styling, with a custom design-token palette
- **Stripe Checkout** for payments (serverless API route)
- Cart state via React Context + `localStorage`

## 1. Run it locally (VS Code)

```bash
npm install
cp .env.example .env.local   # then fill in the keys below
npm run dev
```

Open http://localhost:3000.

The site renders fully with no keys set at all — `/api/checkout` falls back
to a "demo mode" that skips straight to the success page. To test a real
payment flow locally:

```bash
# Terminal 1
npm run dev

# Terminal 2 — forwards Stripe webhook events to your local server and
# prints a webhook signing secret to paste into .env.local
stripe listen --forward-to localhost:3000/api/webhook
```

Keys you can add to `.env.local`, all optional but each unlocks one piece:

| Variable | Unlocks | Get it from |
|---|---|---|
| `STRIPE_SECRET_KEY` | Real Stripe Checkout | https://dashboard.stripe.com/test/apikeys |
| `STRIPE_WEBHOOK_SECRET` | Order logging + triggers confirmation email | `stripe listen` output, or a webhook you create in the Stripe Dashboard |
| `RESEND_API_KEY` | Branded order confirmation emails | https://resend.com/api-keys |
| `ORDER_EMAIL_FROM` | The "from" address on those emails (must be a domain verified in Resend) | — |

Test card for Stripe: `4242 4242 4242 4242`, any future expiry, any CVC/ZIP.

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Origen Labs: initial site"
```

Then either:

**With GitHub CLI (`gh`):**
```bash
gh repo create origen-labs --private --source=. --remote=origin --push
```

**Without it** — create an empty repo at https://github.com/new (don't
initialize it with a README), then:
```bash
git remote add origin https://github.com/<your-username>/origen-labs.git
git branch -M main
git push -u origin main
```

## 3. Deploy to Vercel

1. Go to https://vercel.com/new and import the `origen-labs` GitHub repo.
2. Framework preset: **Next.js** (auto-detected). Leave build settings default.
3. Under **Environment Variables**, add whichever of the four keys above you
   want live (at minimum `STRIPE_SECRET_KEY` for real payments).
4. Click **Deploy**. Vercel builds and gives you a live URL
   (e.g. `origen-labs.vercel.app`).
5. **Set up the production webhook** (do this after the first deploy, once
   you have a real URL):
   - Stripe Dashboard → Developers → Webhooks → **Add endpoint**
   - Endpoint URL: `https://<your-deployment-url>/api/webhook`
   - Event to send: `checkout.session.completed`
   - Copy the generated **signing secret** and add it to Vercel as
     `STRIPE_WEBHOOK_SECRET` (Project → Settings → Environment Variables),
     then redeploy so the new env var takes effect.

To point a custom domain (e.g. origenlabs.com) at the deployment, add it under
Vercel → Project → Settings → Domains.

## Project structure

```
app/
  layout.tsx          Root layout: fonts, header, footer, cart provider
  page.tsx             Home
  about/                About Origen Labs
  ingredients/          OriGen™ complex breakdown
  shop/                 Product grid
  shop/[slug]/          Product detail
  cart/                 Cart page (client)
  checkout/success/     Post-payment confirmation
  checkout/cancel/      Payment canceled
  contact/              Contact form
  api/checkout/         Stripe Checkout Session creation
  api/webhook/           Stripe webhook: logs orders, sends confirmation email
components/             Header, Footer, ProductCard, ProductIllustration, CellMotif,
                         AddToCartButton, DiscountPopup, NewsletterForm
lib/
  products.ts             Product catalog (edit here to add/change products)
  cart-context.tsx        Cart state (Context + localStorage)
  stripe.ts                Stripe SDK helper
  email.ts                 Resend order-confirmation email
```

## Editing products

All product data lives in `lib/products.ts` — name, price, description,
ingredient panel. Add a new object to the `PRODUCTS` array and a new page is
generated automatically at `/shop/<slug>`.

## Brand tokens

Defined in `tailwind.config.ts`:
- `forest` — deep green, primary brand color (`#16302A`)
- `gold` — accent (`#C9A24B`)
- `parchment` — background (`#F5F1E6`)
- `ink` — body text (`#14140F`)

Fonts: **Fraunces** (display/serif), **Public Sans** (body), **IBM Plex Mono**
(data, prices, ingredient doses) — loaded via `next/font/google` in
`app/layout.tsx`, so no manual font files are needed. (These fetch from Google
Fonts at build time, which requires normal internet access — this works out of
the box on Vercel.)

## Notes on the checkout

This uses Stripe's hosted Checkout page (`stripe.checkout.sessions.create`),
which is the fastest path to a real, secure payment flow without building your
own card form. If you'd rather use Shopify, Snipcart, or another provider,
swap out `app/api/checkout/route.ts` and the `fetch` call in `app/cart/page.tsx`.
