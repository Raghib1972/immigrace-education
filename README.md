# Immigrace Education website

React 18 + Vite + Tailwind + React Router. Deploys to Vercel (static site + 2 serverless payment functions).

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # builds the site, then generates sitemap + per-page SEO files
npm run test:api     # security tests for the payment API
```

## Where to edit content (no code changes needed)
| What | File |
|---|---|
| Phone, WhatsApp, email, menu, footer links | `src/utils/constants.js` |
| Homepage cards, pathways, testimonials | `src/data/homeData.js` |
| Career areas, careers, assessment questions | `src/data/careerData.js` |
| Australia / New Zealand guides, costs, FAQs | `src/data/countries.js` |
| IELTS / PTE / TOEFL / languages, quizzes | `src/data/prepData.js`, `src/data/quizData.js` |
| Blog posts | `src/data/blogPosts.js` |
| FAQs page | `src/data/faqs.js` |
| **Course prices** | `shared/plans.js` (see Payments) |

Visa rules, fees and test formats change often. Each guide shows "last checked" (`LAST_CHECKED`); re-verify and update it.

## Environment variables
Copy `.env.example` to `.env` for local work. On Vercel set them in Project > Settings > Environment Variables.

| Variable | Purpose |
|---|---|
| `VITE_SHEETS_URL` | Google Apps Script URL. Without it, form submissions are NOT saved anywhere. |
| `VITE_GA_ID` | Google Analytics 4 ID (optional). Respects Do Not Track. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Server only. **Never** prefix with `VITE_`. |

## Leads to Google Sheets
1. Create a Google Sheet, then Extensions > Apps Script. Paste `docs/google-apps-script.js`.
2. Deploy > New deployment > Web app, access "Anyone". Copy the URL into `VITE_SHEETS_URL`.
3. One tab is created per form type (career-assessment, booking, enrolment, ...).

## Online payments (Razorpay)
Off by default: every plan shows "Enquire Now" and saves an enquiry.
1. Add the plan id and price (INR) in `shared/plans.js`, e.g. `"ielts-live": 15000`. Plan ids are in `src/data/prepData.js`.
2. Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in Vercel (use `rzp_test_` keys first).
3. Redeploy. The button becomes "Enrol Now".

The price is set on the server from `shared/plans.js`, so visitors cannot change it. Payments are confirmed only after the server verifies Razorpay's signature (`api/verify-payment.js`). Check each paid enrolment in the Razorpay dashboard before delivering service, and have the policy pages reviewed before taking real money.

## SEO
`npm run build` creates `dist/sitemap.xml` and an HTML file per page with its own title, description and social preview (so WhatsApp and Google previews are correct). New pages: add them to the list in `scripts/seo.mjs`. After launch, submit the sitemap in Google Search Console.

## Before launch checklist
- [ ] Replace placeholder testimonials in `homeData.js` with real, permitted ones
- [ ] Final logo (SVG) in `src/components/common/Logo.jsx`; hero student photo at `src/assets/hero/student.png`
- [ ] Course prices in `shared/plans.js` and a counsellor / batch details
- [ ] Verify costs, visa and test details against official sites
- [ ] Legal review of Privacy, Terms and Refund pages
- [ ] Set `VITE_SHEETS_URL`; submit a test form and check the Sheet
- [ ] Razorpay test payment, then live keys
- [ ] Add the domain in Vercel and submit the sitemap
