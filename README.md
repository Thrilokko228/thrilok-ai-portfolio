# Kotapati Venkata Thrilok — Generative AI & Agentic AI Engineer Portfolio

Production-ready personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Folder Structure

```text
portfolio/
├── public/
│   ├── resume/
│   │   └── README.md                # Place Kotapati_Venkata_Thrilok_Resume.pdf here
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── profile.jpg              # Uploaded headshot portrait
│   ├── components/
│   │   ├── ArchitectureDiagram.tsx  # Interactive RAG / Agentic / Multi-Agent pipeline diagrams
│   │   ├── BackToTop.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx               # Sticky nav, scroll progress, active section indicator
│   │   ├── NeuralCanvas.tsx         # Interactive neural network Canvas 2D visualization
│   │   ├── PageLoader.tsx
│   │   ├── ProjectCaseStudyModal.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── SocialIcons.tsx
│   ├── data/
│   │   └── portfolio.ts             # Single source of truth for all editable content
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   └── useScrollProgress.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── NotFoundPage.tsx         # Custom 404 route
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── ArchitectureSection.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProfilesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── styles/
│   │   └── index.css
│   ├── types/
│   │   └── portfolio.ts
│   ├── utils/
│   │   └── resume.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── index.html                       # SEO, Open Graph, Twitter Card & JSON-LD Person schema
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                      # SPA rewrites + security headers for Vercel
└── vite.config.ts
```

## Customization Checklist

1. **Resume PDF**: Copy your actual PDF to `public/resume/Kotapati_Venkata_Thrilok_Resume.pdf`.
2. **Experience Placeholders**: Update employer names and exact designations in `src/data/portfolio.ts` (`EXPERIENCE_ITEMS`).
3. **Education & Certifications**: Update `EDUCATION_PLACEHOLDERS` and `CERTIFICATION_PLACEHOLDERS` in `src/data/portfolio.ts`.
4. **Availability Indicator**: Set `PROFILE.availability.confirmAvailability = true` in `src/data/portfolio.ts` when you want to advertise active availability.
5. **Contact Domain / Sitemap**: Update `https://thrilok.dev/` in `public/robots.txt` and `public/sitemap.xml` once your custom domain is live.

## Installation & Local Development

```bash
cd portfolio
npm install
npm run dev
```

## Contact Form Environment Variables

Copy `.env.example` to `.env` and configure **either** Formspree or EmailJS:

```env
# Option 1: Formspree
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id

# Option 2: EmailJS
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If neither provider is set, submitting the form gracefully opens a pre-filled `mailto:` fallback to `kvenkatathrilok9@gmail.com` and displays setup instructions.

## Build & Typecheck

```bash
npm run build
npm run preview
```

## Deploy to Netlify (Recommended)

1. Push the `portfolio/` directory to GitHub as `thrilok-ai-portfolio`.
2. In **Netlify**, click **Add new site → Import an existing project** and select your `thrilok-ai-portfolio` repo.
3. Build settings (also pre-configured in `netlify.toml` and `public/_redirects`):
   - **Base directory**: leave empty (or `portfolio` if pushing the parent folder)
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Add your Formspree or EmailJS `VITE_*` variables under **Site configuration → Environment variables**.
5. Deploy — `netlify.toml` and `public/_redirects` handle SPA routing and security headers automatically.

## Deploy to Vercel

1. Import the repository into Vercel (set **Root Directory** to `portfolio` if part of a monorepo).
2. Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.
3. Add your `VITE_*` environment variables in **Project Settings → Environment Variables**.
4. Deploy — `vercel.json` handles SPA rewrites and security headers.
