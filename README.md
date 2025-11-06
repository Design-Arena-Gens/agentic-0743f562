# Elite Content Generator

Transform a topic idea into a publication-ready article complete with a strategic outline, SEO-friendly hierarchy, and tone-aware storytelling tailored to your audience.

## ✨ What it Does

- Gathers core inputs: topic, primary keyword, supporting keywords, target audience, tone, length, and call to action
- Builds a research-informed outline with a single H1, 3–5 H2 sections, and relevant H3 subheads
- Writes a full article that speaks directly to the reader, weaving in secondary keywords naturally
- Delivers contextual metadata including estimated word count and persona notes for quick editorial review

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000` and complete the form to generate content instantly.

## 🛠 Tech Stack

- [Next.js 14 (App Router)](https://nextjs.org/)
- [React 18](https://react.dev/)
- TypeScript
- Custom CSS with glassmorphism-inspired styling

## 📦 Production Build

```bash
npm run build
npm start
```

## 🧭 Project Structure

```
├── app/
│   ├── layout.tsx        # Global layout and metadata
│   ├── page.tsx          # Main interface and form logic
│   └── globals.css       # Global styling
├── components/
│   └── ArticlePreview.tsx # Renders the generated outline + article
├── lib/
│   └── contentGenerator.ts # Article synthesis logic
├── package.json
└── README.md
```

## ✅ Lint & Type Check

```bash
npm run lint
```

## 📬 Deployment

Optimized for Vercel. After building locally, deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-0743f562
```
