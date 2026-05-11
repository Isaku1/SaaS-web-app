# Luma Canvas

A premium Canva-inspired SaaS design app built with Next.js, TypeScript, Tailwind CSS, shadcn-style UI primitives, Framer Motion, Konva, Supabase, and Stripe.

## Features

- Drag-and-drop editor with editable text, uploads, shapes, resizing, layers, undo/redo, autosave, and export to PNG, JPG, and PDF
- Templates, Brand Kit, AI text-to-design, and background-removal API surfaces
- Landing, pricing, dashboard, login, signup, and editor pages
- Supabase schema for users, teams, projects, templates, collaborators, and sharing
- Stripe checkout and webhook routes for Free and Pro subscriptions

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in Supabase and Stripe keys for production integrations.

Apply the database schema in `supabase/schema.sql` from the Supabase SQL editor or CLI.
