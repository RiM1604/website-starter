# Working on this site

- Use Node 24 and npm. Run npm ci for a fresh checkout. Run npm run dev to start Vite.
- Superpowers is bundled here. Start with .agents/skills/using-superpowers/SKILL.md and use the relevant skill files under .agents/skills. If the skill selector is unavailable, read the files directly.
- The palette demo is disposable. Replace it and its tests when building a new site. Keep components in src and use Tailwind, Lucide and motion/react where useful.
- Preserve keyboard access, visible focus and reduced motion. Check phone and desktop layouts when browser tools are available.
- Keep credentials out of the client and Git. VITE_ variables are public.
- Run npm run check before finishing. Report the results and any checks you could not run.
- Leave .agents vendor files alone unless updating Superpowers.
