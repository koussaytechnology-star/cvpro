# ✦ CVpro — Professional CV Builder
### Build free. Pay $7 to download. No subscription.

---

## 🚀 How to Deploy (Step by Step — Free)

### STEP 1 — Install tools on your PC

1. Download **Node.js** from https://nodejs.org (choose LTS version)
2. Download **VS Code** from https://code.visualstudio.com
3. Download **Git** from https://git-scm.com

---

### STEP 2 — Set up the project

Open a terminal (or VS Code terminal) and run:

```bash
# Go into the project folder
cd cvpro

# Install all dependencies
npm install
```

---

### STEP 3 — Create your Stripe account (to receive money)

1. Go to **https://stripe.com** and create a free account
2. Verify your email
3. In the Stripe dashboard, go to **Developers → API keys**
4. Copy your **Publishable key** (starts with `pk_live_`) and **Secret key** (starts with `sk_live_`)

> ⚠️ While testing, use the **test keys** (pk_test_ and sk_test_) so no real money is charged.

---

### STEP 4 — Set up your environment variables

```bash
# Copy the example file
cp .env.example .env.local
```

Open `.env.local` and fill in your Stripe keys:

```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_YOUR_KEY_HERE
STRIPE_SECRET_KEY=sk_live_YOUR_KEY_HERE
NEXT_PUBLIC_CV_PRICE=700
NEXT_PUBLIC_SITE_URL=https://YOUR-SITE.vercel.app
```

---

### STEP 5 — Test it locally

```bash
npm run dev
```

Open your browser and go to **http://localhost:3000**

Your site is running! Test the full flow with Stripe test cards:
- Card number: `4242 4242 4242 4242`
- Expiry: any future date (e.g. 12/34)
- CVV: any 3 digits (e.g. 123)

---

### STEP 6 — Put it online for free (Vercel)

1. Create a free account at **https://vercel.com** (sign in with GitHub)
2. Create a free account at **https://github.com** if you don't have one
3. Push your code to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cvpro.git
git push -u origin main
```

4. Go to **https://vercel.com/new** → Import your GitHub repo
5. In Vercel's settings, add your **Environment Variables** (same as .env.local)
6. Click **Deploy** — your site will be live in 2 minutes!

---

### STEP 7 — Switch to live Stripe keys

1. In Stripe dashboard, go to **Developers → API keys**
2. Toggle off "Test mode"
3. Copy the LIVE keys (pk_live_ and sk_live_)
4. In Vercel: go to your project → **Settings → Environment Variables**
5. Update the Stripe keys with your live keys
6. Redeploy

---

## 💰 How you get paid

Every time someone pays $7:
- Stripe takes ~$0.59 (2.9% + $0.30)
- **You keep ~$6.41**
- Money lands in your Stripe balance, then transfers to your bank account

You can see all payments in your **Stripe Dashboard → Payments**.

---

## 📁 Project Structure

```
cvpro/
├── pages/
│   ├── index.js          ← Landing page (home)
│   ├── builder.js        ← CV builder with live preview
│   ├── success.js        ← Download page after payment
│   ├── _app.js           ← App wrapper
│   └── api/
│       ├── create-checkout.js  ← Creates Stripe payment session
│       └── verify-payment.js   ← Verifies payment was completed
├── components/
│   └── CVTemplates.jsx   ← The 3 CV templates (Modern, Classic, Minimal)
├── styles/
│   └── globals.css       ← Global styles + print styles
├── .env.example          ← Template for your secret keys
└── package.json          ← Project dependencies
```

---

## 🎯 How to get your first customers (free marketing)

### Reddit (biggest opportunity)
Post in these subreddits — millions of job seekers:
- r/jobs (2.5M members)
- r/resumes (500K members)
- r/careerguidance (1.2M members)
- r/cscareerquestions (for tech jobs)

**What to post:** "I built a free CV builder — you only pay $7 to download. Would love feedback!" with a screenshot.

### Facebook Groups
Search for "job seekers [your country]" — join and post your link.

### LinkedIn
Post: "I built a tool that creates a professional CV in 5 minutes. No subscription — pay $7 once to download. Here's the link: [your site]"

### YouTube / TikTok
Record a 60-second screen recording of yourself building a CV. Post it. Title: "Create a professional CV in 5 minutes."

---

## 🔧 Customization

**Change the price:** Edit `NEXT_PUBLIC_CV_PRICE` in `.env.local` (in cents, so 700 = $7.00)

**Change your currency:** In `pages/api/create-checkout.js`, change `currency: 'usd'` to `'eur'`, `'gbp'`, `'tnd'`, etc.

**Add more templates:** Add a new template function in `components/CVTemplates.jsx` and add it to the template chooser in `pages/builder.js`

**Add your logo:** Put your image in `/public/logo.png` and reference it in the nav

---

## ❓ FAQ

**Q: Do I need to pay for hosting?**
A: No. Vercel's free tier is enough for thousands of visitors per month.

**Q: Do I need a bank account to receive Stripe payments?**
A: Yes — Stripe will ask for your bank details to transfer money. They support most countries.

**Q: Can I change the price?**
A: Yes, just update `NEXT_PUBLIC_CV_PRICE` in your environment variables.

**Q: What if someone tries to download without paying?**
A: The download page (`/success`) verifies the payment with Stripe's API before showing the download button. You can't access it without a valid paid session ID.

---

## 📞 Need Help?

If something doesn't work:
1. Check that your `.env.local` file has the correct Stripe keys
2. Make sure you ran `npm install`
3. Check the terminal for error messages — they usually tell you exactly what's wrong

Good luck! 🚀
