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

## Internet deployment

Build the client and start the single Express server:

```bash
npm install
npm run build
npm start
```

Deploy the project to a Node-compatible host, set `PORT` from the host environment, and provide the `RAZORPAY_KEY_ID` test key. The Express server serves both the API and the Vite build.

## GitHub Pages

Pushing to `main` builds and deploys the static frontend to GitHub Pages. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The project site will be available at `https://srisridevi1206.github.io/ott_proj_Luna/` after the workflow completes.

GitHub Pages does not run the Express API. The browsing experience is static, but sign-in, registration, email, and payment API features require deploying `server/` to a Node-compatible host and configuring the frontend to use that API.
