# Web starter

A client-side React + TypeScript site built with Vite, Tailwind CSS, Motion and Lucide. The small palette browser exercises the stack without API keys or external services.

## First push

Create an empty repository at https://github.com/new with no README, license or gitignore. Open PowerShell inside the extracted folder containing package.json. Replace OWNER and REPO below.

```powershell
git init -b main
git add .
git status --short
git commit -m "Add web starter and Superpowers"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

Sign in with GitHub if prompted. If Git asks for your identity, configure git config user.name and git config user.email in this folder and retry the commit before pushing.

## Codex Cloud

In Settings → Codex Cloud → Environments → Create environment, connect GitHub and select the new repository. Select Get started. Give setup this instruction:

> Use Node 24. From the repository root run npm ci --include=dev and npm run check. Save npm ci --include=dev as the install command. Start the site with npm run dev -- --host 0.0.0.0 --port 5173 --strictPort when a preview is needed.

Review the setup and publish the environment. Start a new task in it. Example:

> Read AGENTS.md and use Superpowers brainstorming. Replace the palette demo with a responsive portfolio for my design projects. Ask me about the content first. After implementation, update tests, run npm run check and inspect mobile and desktop layouts.

[Cloud setup](https://learn.chatgpt.com/docs/environments/cloud-environments) · [Repo skills](https://learn.chatgpt.com/docs/build-skills)

## Local development

Use Node 24 with npm. In PowerShell run npm.cmd ci then npm.cmd run dev and open the printed URL. Run npm.cmd run check for Vitest, type checking and production build. The generated dist folder can be deployed to a static host. Use npm.cmd run preview to serve the built version locally.

Edit src/main.tsx and src/style.css. Replace the demo data and test in src/palettes* as needed. Never include private keys in client code.

## Superpowers

The .agents directory contains the Codex manifest, icons, license and 15 skills from [obra/superpowers 7.1.0](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195). This pinned copy uses repository skill discovery. It does not register an account-wide plugin or update automatically. The upstream README in .agents describes other platforms too. No global installation is required for reading the skills here.
