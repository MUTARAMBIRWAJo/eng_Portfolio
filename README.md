# Mutarambirwa Joseph — Portfolio

A production-ready personal portfolio built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## ⚡ Deploy to Vercel

This project is **zero-config Vercel ready**.

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Click Deploy — done ✅

### Optional: GitHub API Token

To avoid GitHub API rate limits on the Live Activity section, add this env var in Vercel:

```
GITHUB_TOKEN=your_github_personal_access_token
```

## 🗂 Project Structure

```
├── app/
│   ├── api/github/route.ts    # GitHub repos API
│   ├── globals.css
│   ├── layout.tsx             # Root layout + SEO metadata
│   └── page.tsx               # Home page
├── components/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── GitHubActivity.tsx
│   │   └── Contact.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── data/
│   ├── projects.ts            # Project data
│   └── skills.ts              # Skills, certs, experience data
└── lib/
    └── utils.ts
```

## 🎨 Design System

- **Dark theme** with glassmorphism + subtle gradients
- **Fonts**: Syne (headings) + DM Sans (body) + JetBrains Mono
- **Accent colors**: Cyan `#00D4FF`, Teal `#00B4A6`, Green `#39FF14`, Orange `#FF6B35`
- **Animations**: Framer Motion with scroll-triggered reveals

## 🔧 Customization

Edit data files to update content without touching components:

- `data/projects.ts` — Add/edit projects
- `data/skills.ts` — Update skills, experience, certifications

## 📬 Contact Form

The contact form is frontend-only. To make it functional, integrate with:
- [Resend](https://resend.com) — recommended
- [Formspree](https://formspree.io) — no-code option
- [EmailJS](https://emailjs.com) — client-side option
