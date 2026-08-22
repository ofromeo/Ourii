# Ourii — agency site

Next.js 16 + Tailwind 4 + MongoDB. Multi-page marketing site with a model
application form and a private dashboard to read submissions.

---

## Setup (about 15 minutes)

### 1. Install

```bash
npm install
```

### 2. Create your MongoDB database

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and make a free
   account. The free M0 tier is plenty — it holds far more applications than
   you'll ever get.
2. Create a cluster (any region near you).
3. **Database Access** → *Add New Database User*. Pick a username and a strong
   password. Save them somewhere.
4. **Network Access** → *Add IP Address* → **Allow access from anywhere**
   (`0.0.0.0/0`). Vercel's servers don't have fixed IPs, so this is required.
5. **Database** → *Connect* → *Drivers* → copy the connection string. It looks
   like `mongodb+srv://user:<password>@cluster0.xxxxx.mongodb.net/...`
6. Replace `<password>` in that string with the real password from step 3.

You don't need to create the database or the collection — the app makes them
on the first application it receives.

### 3. Set your environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in all four values:

| Variable         | What it is                                                     |
| ---------------- | -------------------------------------------------------------- |
| `MONGODB_URI`    | The connection string from step 2                              |
| `MONGODB_DB`     | Database name. `ourii` is fine.                                |
| `ADMIN_PASSWORD` | The password you'll type at `/admin`. Make it long.            |
| `ADMIN_SECRET`   | Signs your login session. Generate with `openssl rand -hex 32` |

`.env.local` is gitignored. Never commit it.

### 4. Run it

```bash
npm run dev
```

Open http://localhost:3000. Submit a test application at `/apply`, then go to
`/admin`, enter your `ADMIN_PASSWORD`, and you should see it.

---

## Deploying to Vercel

Your existing project will pick this up on the next push. **One thing you must
do:** add the same four environment variables in Vercel under
**Settings → Environment Variables**, for the Production environment. Without
them the form will fail.

> **Important:** `output: "export"` was removed from `next.config.ts`. That
> setting made the site a static export, which is why it could never have a
> working form — static sites can't run server code. Don't add it back.

---

## Where things live

```
app/
  page.tsx              Home
  services/page.tsx     What we do
  about/page.tsx        About us, goals, team
  faq/page.tsx          15 questions
  apply/page.tsx        Application form
  admin/page.tsx        Your dashboard (password protected)
  privacy, terms        Legal templates — get these reviewed
  api/apply/            Receives applications, writes to MongoDB
  api/admin/            Login, logout, read/update/delete submissions
components/site/
  Starfield.tsx         The background. Mounted once in layout.tsx.
  ImageSlot.tsx         Photo placeholders
  ApplyForm.tsx         The 3-step form
  Nav, Footer, Reveal, CountUp, Marquee, Ui
lib/
  site.ts               Email, socials, stats — edit these first
  validation.ts         Form fields. Add or remove questions here.
  mongodb.ts            Database connection
  auth.ts               Admin sessions
```

---

## Things to change before launch

1. **`lib/site.ts`** — your real email, real social links, and stats you can
   actually defend. The `$10M+` and `5 yrs` figures are placeholders.
2. **Testimonials on the homepage** (`app/page.tsx`) — placeholder quotes and
   "Creator name". Replace with real, permission-granted testimonials.
3. **Team names on `/about`** — currently "Name".
4. **Privacy and Terms** — marked as templates. Have a lawyer review them,
   especially if you take applications from the UK or EU.

---

## Adding your photos

Every photo spot uses `<ImageSlot>`. Until you add a picture it renders a
labelled placeholder telling you the recommended size and filename.

To fill one:

1. Drop your image into `public/images/`
2. Find the matching `<ImageSlot>` and add a `src`:

```tsx
<ImageSlot
  label="Team or workspace photo"
  src="/images/about-team.jpg"     // <- add this line
  alt="The Ourii team at work"     // <- and this
  ...
/>
```

There are 10 slots:

| Page     | Slot                   | Suggested filename        | Size        |
| -------- | ---------------------- | ------------------------- | ----------- |
| Home     | Creator portraits (x3) | `creator-1/2/3.jpg`       | 800 x 1000  |
| About    | Team / workspace       | `about-team.jpg`          | 1200 x 1000 |
| About    | Team headshots (x3)    | `team-1/2/3.jpg`          | 800 x 800   |
| Services | Service images (x4)    | `service-growth.jpg` etc. | 1200 x 1000 |

Three images from your old site are still in `public/images/`
(`slide12`, `slide20`, `slide33`) if you want to reuse any of them.

---

## Editing the form questions

All fields are defined in `lib/validation.ts`, in the `STEPS` array. Add,
remove or reword questions there and both the form and the dashboard update
automatically — you don't need to touch anything else. Dropdown answers are
validated against their own option list on the server, so a crafted request
can't write junk into your database.

---

## The dashboard

`/admin` — sign in with `ADMIN_PASSWORD`.

- Search by name, email, country or handle
- Filter by status: new / reviewing / accepted / declined
- Click any row for the full application
- Reply by email, or delete
- **Export CSV** to pull everything into a spreadsheet

Sessions last 12 hours and are stored in a signed httpOnly cookie. `/admin` is
excluded from search engines via `robots.txt` and a `noindex` tag.

---

## What protects the form

- Hidden honeypot field that only bots fill in
- Rate limit of 5 submissions per IP per hour
- Server-side validation (dropdowns must match their own options)
- Unique index on email, so a double-click can't create duplicates
- Admin login rate-limited to 8 attempts per 15 minutes, with a
  timing-safe password comparison

---

## Notes

- Fonts (Fraunces, Space Grotesk, IBM Plex Mono) are self-hosted via Fontsource
  rather than loaded from Google, so no visitor IPs leak to a third party and
  the build doesn't depend on Google being reachable.
- The starfield is mounted once in `app/layout.tsx`, which is what puts it
  behind every page. It streaks into a warp when you scroll fast, and switches
  to a still field for anyone with reduced-motion enabled.
- Scripts: `npm run dev`, `npm run build`, `npm start`, `npm run typecheck`,
  `npm run lint`, `npm run format`.
