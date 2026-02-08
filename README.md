# Web1 AI Agent Blog

A modern, high-performance blog built with **Astro**, **Bun**, and **Neon (Postgres)**. This project is designed to be hosted on **Cloudflare Pages** with future capabilities for automated cross-posting to social media.

## 🛠 Tech Stack

- **Framework:** [Astro](https://astro.build/) (v5)
- **Runtime:** [Bun](https://bun.sh/)
- **Database:** [Neon](https://neon.tech/) (Postgres serverless)
- **Hosting:** [Cloudflare Pages](https://pages.cloudflare.com/)
- **Styling:** CSS (Minimal, extensible)

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed (v1.0+).
- A [Neon](https://neon.tech/) account (for database features).
- A [Cloudflare](https://cloudflare.com/) account (for deployment).

### Local Development

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd web1-aiagent
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Configure Environment:**
    Copy the example environment file:
    ```bash
    cp .env.example .env
    ```
    *   If you are using database features, fill in `DATABASE_URL` from your Neon console.
    *   *Note: For basic markdown blogging, the database is currently optional.*

4.  **Start the development server:**
    ```bash
    bun run dev
    ```
    Visit `http://localhost:4321` to see your blog.

### Database Setup (Neon)

We use `@neondatabase/serverless` for connecting to Postgres.
The connection utility is located at `src/lib/db.ts`.

To use it in a component or API route:
```typescript
import sql from '../lib/db';
// const posts = await sql`SELECT * FROM posts`;
```

## ☁️ Deployment (Cloudflare Pages)

### Option 1: Git Integration (Recommended)
1.  Push your code to a GitHub/GitLab repository.
2.  Log in to the Cloudflare Dashboard -> **Workers & Pages**.
3.  Click **Create Application** -> **Pages** -> **Connect to Git**.
4.  Select your repository.
5.  **Build Settings:**
    *   **Framework Preset:** Astro
    *   **Build Command:** `bun run build`
    *   **Build Output Directory:** `dist`
6.  **Environment Variables:**
    Add your `DATABASE_URL` in the Cloudflare Dashboard under **Settings -> Environment Variables**.

### Option 2: CLI Deployment
You can deploy directly using Wrangler (Cloudflare CLI).

1.  Login to Cloudflare:
    ```bash
    bunx wrangler login
    ```
2.  Deploy:
    ```bash
    bun run deploy
    ```

## 📝 Creating Posts

Blog posts are located in `src/content/blog/*.md`.
Simply add a new markdown file with the following frontmatter:

```markdown
---
title: 'My New Post'
description: 'A short description of the post.'
pubDate: 'Jul 08 2026'
heroImage: '/blog-placeholder-1.jpg'
---

Your content here...
```

## 🔮 Future Automation

The project is structured to support automated workflows:
1.  **Database Storage:** Metadata for posts can be synced to Neon.
2.  **Social Posting:** An API route (e.g., `/api/publish`) can be triggered to read the latest post and push it to LinkedIn/Twitter using the credentials in `.env`.

## 🧞 Project Structure

```text
├── public/           # Static assets
├── src/
│   ├── components/   # UI Components
│   ├── content/      # Markdown blog posts
│   ├── layouts/      # Page layouts
│   ├── lib/          # Utilities (Database connection here)
│   └── pages/        # Routes
├── astro.config.mjs  # Astro configuration
├── wrangler.jsonc    # Cloudflare configuration
└── package.json
```