# Emran — Developer Portfolio

Personal portfolio of **Emran**, a Full-Stack Web Developer focused on building modern, responsive, and user-friendly web applications.

- **Live Portfolio:** [portfolio-one-sage-33.vercel.app](https://portfolio-one-sage-33.vercel.app)
- **GitHub Repository:** [github.com/Emransani01/Portfolio](https://github.com/Emransani01/Portfolio)

## 📸 Portfolio Screenshot

![Emran's Developer Portfolio](./public/images/Portfolio.PNG)

## 🚀 Tech Stack

- **Framework:** Next.js 16.4.3 (App Router, Turbopack, React Compiler)
- **Frontend:** React 19, TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Fonts:** Inter via `next/font`
- **Backend:** Next.js Route Handlers (Node.js runtime)
- **Email Service:** Resend HTTP API
- **Deployment:** Vercel

## ✨ Features

- Modern, responsive portfolio with anchor-linked sections
- Dark/light theme toggle in both the desktop navigation and mobile menu
- Theme preference persisted in `localStorage`
- Automatic system theme support via `prefers-color-scheme` when no preference has been saved
- Theme applied before first paint to avoid a flash of the wrong theme
- Responsive navigation with a collapsible mobile menu
- Project showcase cards with live demo and GitHub links
- Accessible project details modal with keyboard and focus handling
- Statically generated project detail pages driven by shared project data
- Downloadable resume from `/resume.pdf`
- Contact form with client-side and server-side validation
- Loading, success, and error states for contact submissions
- Contact methods including email, phone, and WhatsApp, plus GitHub profile links
- Resend email delivery with spam protection and a `mailto:` fallback
- SEO metadata, Open Graph and Twitter cards, sitemap, robots configuration, and a custom 404 page
- Deployed on Vercel

## 🛠️ Getting Started

### Prerequisites

- Node.js compatible with Next.js 16
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Emransani01/Portfolio
```

Navigate to the project folder:

```bash
cd Portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |

## ⚙️ Environment Variables

Create a `.env.local` file in the project root and configure the variables below. `.env.local` is ignored by Git; never commit it.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Public site URL used for metadata, canonical URLs, `sitemap.xml`, and `robots.txt`. If omitted, the site falls back to Vercel's production URL or `http://localhost:3000`. |
| `RESEND_API_KEY` | Required for contact email delivery | Server-only Resend API key. Never expose it to the client or prefix it with `NEXT_PUBLIC_`. |
| `CONTACT_TO_EMAIL` | Optional | Address that receives contact messages. Defaults to `emransani01@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Optional | Sender address verified in Resend. Defaults to `Portfolio Contact <onboarding@resend.dev>`. |

On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is provided automatically and is used as the site URL when `NEXT_PUBLIC_SITE_URL` is not set.

You can use `.env.example` as the starting point for your local configuration.

## 📂 Project Structure

```text
Portfolio/
├── public/
│   ├── images/
│   │   ├── Emran.jpg
│   │   ├── Portfolio.PNG
│   │   ├── bazar-dor.png
│   │   ├── FITLOG.PNG
│   │   └── Book Vibe.PNG
│   ├── og.png
│   └── resume.pdf
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── project/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ThemeToggle.tsx
│   │   └── ...
│   ├── data/
│   │   └── projectsData.ts
│   └── lib/
│       └── site.ts
├── .env.example
├── next.config.ts
├── package.json
└── README.md
```

## 🖼️ Project Screenshots

### Bazar Dor

![Bazar Dor project screenshot](./public/images/bazar-dor.png)

### FitLog - Fitness Tracker

![FitLog project screenshot](./public/images/FITLOG.PNG)

### Book Vibe

![Book Vibe project screenshot](./public/images/Book%20Vibe.PNG)

The running app serves these assets from `/images/bazar-dor.png`, `/images/FITLOG.PNG`, and `/images/Book Vibe.PNG`.

## ✏️ Customization

### Projects

Add or update projects in `src/data/projectsData.ts`. The project grid, modal, project detail pages, and sitemap all use this data.

### Images

Store the profile photo and project screenshots in:

```text
public/images/
```

The portfolio screenshot used in this README is:

```text
public/images/Portfolio.PNG
```

### Resume

Replace `public/resume.pdf` with an updated resume. The Hero section links to this file.

### Website URL

Configure `NEXT_PUBLIC_SITE_URL` with the production website URL for canonical URLs and SEO metadata.

## 📬 Contact Form Setup

The contact form posts JSON to `/api/contact`, a server-side Next.js route handler.

1. Create an account at [Resend](https://resend.com).
2. Generate an API key.
3. Copy `.env.example` to `.env.local`.
4. Configure the required environment variables.
5. Verify your sender domain or configure an eligible test sender.

The route handler:

- Validates the submitted fields.
- Rejects oversized bodies, invalid JSON, and a filled honeypot field.
- Limits repeated submissions to 5 requests per 10 minutes per IP address (in memory, per server instance).
- Sends the message through Resend's HTTP API.
- Returns `503` with a `not_configured` code when `RESEND_API_KEY` is missing.
- Returns an error response if Resend rejects the message.

The UI only shows success after a successful response. On failure it displays the error and provides a prefilled `mailto:` link so the visitor can still send the message directly.

**Security:** Never commit `.env.local` or expose `RESEND_API_KEY` in the repository.

## 🚀 Deployment

This portfolio is deployed on [Vercel](https://vercel.com).

To deploy updates:

1. Push your changes to GitHub.
2. Import or connect the repository in Vercel.
3. Configure the required environment variables.
4. Deploy the application.

## 🔗 Links

- **Live Portfolio:** [portfolio-one-sage-33.vercel.app](https://portfolio-one-sage-33.vercel.app)
- **GitHub Repository:** [github.com/Emransani01/Portfolio](https://github.com/Emransani01/Portfolio)
- **Email:** [emransani01@gmail.com](mailto:emransani01@gmail.com)

---

**Built with ❤️ by Emran**
