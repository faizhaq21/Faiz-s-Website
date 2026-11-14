# Faiz Ni'matul Haq — Data Analyst Portfolio

Trilingual (English / Indonesian / Turkish) interactive portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **TypeScript**, and **Framer Motion** (`motion/react`).

---

## 1. Editing Content Locally

1. Install **Node.js 20+** (or 22+) on your computer.
2. Open a terminal in the project folder and install dependencies:
   ```bash
   npm install
   ```
3. To edit portfolio content (bio, education, skills, projects, certifications, awards, experience, activities, testimonials, or translations):
   - Main data & trilingual content: `src/data/portfolioData.ts`
   - UI labels & translations: component files inside `src/components/`
   - Public images, badges, and CV PDF: `public/assets/`
4. Start the local preview server:
   ```bash
   npm run dev
   ```
   Then open **http://localhost:3000** in your browser.
5. Before pushing changes, verify there are no TypeScript or build errors:
   ```bash
   npm run lint
   npm run build
   ```
   You can also preview the exact production static build locally:
   ```bash
   npm run preview
   ```

---

## 2. Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

---

## 3. Deploying to Vercel (Free Domain)

This repository includes `vercel.json` pre-configured for **Vite** and **SPA route rewrites** so every dedicated sub-page (`/education`, `/skills`, `/projects`, `/credentials`, `/awards`, `/experience`, `/activities`, `/recommendations`, `/references`, `/contact`) loads and refreshes cleanly without 404 errors.

1. Log in to [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and import your GitHub repository.
3. Verify the Vercel project settings (auto-detected from `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Click **Deploy**.
5. Every subsequent `git push` to `main` on GitHub will automatically trigger a fresh Vercel deployment matching your local `npm run build` / `npm run preview` output.

### Automated Deployment via GitHub Actions (`.github/workflows/deploy.yml`)

A GitHub Actions workflow is included to automatically run `npm run lint`, `npm run build`, and deploy to Vercel production whenever you push to `main` (or trigger manually from the **Actions** tab).

To enable it in your GitHub repository:

1. Run `npx vercel link` once locally inside your project folder to connect it to your Vercel project (this creates a local `.vercel/project.json` containing your `orgId` and `projectId`, which should not be committed).
2. Create a Vercel API token at **Vercel Dashboard → Account Settings → Tokens**.
3. In your GitHub repository, go to **Settings → Secrets and variables → Actions → New repository secret** and add these three secrets:
   - `VERCEL_TOKEN` — your Vercel API token
   - `VERCEL_ORG_ID` — the `orgId` value from `.vercel/project.json`
   - `VERCEL_PROJECT_ID` — the `projectId` value from `.vercel/project.json`

