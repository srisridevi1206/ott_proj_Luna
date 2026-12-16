# Luma

A polished, responsive OTT streaming experience built with React and Vite. The current MVP includes a cinematic browse experience, responsive navigation, search, title details, My List, continue watching, curated rows, and subscription pricing.

## Run locally

```bash
npm install
npm run dev
```

- Web app: http://localhost:5173
- API health: http://localhost:5000/api/health

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite and the API together |
| `npm run build` | Create the production client build |
| `npm run preview` | Preview the production build |
| `npm start` | Start the API |

## Product notes

The UI uses a local catalog model and browser state for the demo so it is usable without credentials or paid services. The Express health endpoint is intentionally small and provides a clean seam for adding the production auth, catalog, playback, and Razorpay services described in the assignment brief.

## Feature endpoints

- `POST /api/auth/register`
- `POST /api/auth/verify`
- `POST /api/auth/login`
- `POST /api/profiles`
- `POST /api/payments/razorpay/test-order`
- `POST /api/subscriptions`
- `POST /api/notifications/email`

The demo account, profile, verification, subscription and notification flows are implemented in memory. Replace the in-memory stores with a database and a real SMTP/Razorpay provider before production use. Set `RAZORPAY_KEY_ID` to your test key ID when enabling the checkout.

## Optional provider configuration

Configure EmailJS and Razorpay test credentials through server environment variables:

```env
EMAILJS_PUBLIC_KEY=your_emailjs_public_key
EMAILJS_SERVICE_ID=your_emailjs_service_id
EMAILJS_TEMPLATE_ID=your_emailjs_template_id
EMAILJS_PRIVATE_KEY=optional_emailjs_private_key
RAZORPAY_KEY_ID=rzp_test_your_key_id
```

The EmailJS template should accept `to_email`, `subject`, `message`, and `from_name`.

## Deploy to Vercel

Import this GitHub repository as a new project in Vercel and keep the project root as the root directory. Vercel builds the Vite frontend and routes `/api/*` requests to the Express API.

Add the optional EmailJS and Razorpay values from the section above in the Vercel project's environment variables, then redeploy. The demo account and subscription stores run in memory on Vercel and are not persistent; use a database before relying on real accounts.
