# QA Automation Portfolio

React + TypeScript + Tailwind CSS + Framer Motion (Vite).

    npm install
    npm run dev      # local dev server
    npm run build    # production build in dist/

## Updating content (no component changes needed)
All content lives in `src/data/`:
- `profile.ts`: name, intro, about text, education, email, LinkedIn/GitHub, resume path, profile image, stats inputs
- `projects.ts`: add a project object and it appears in the grid, filters, search and modal
- `experience.ts`, `certifications.ts`, `skills.ts`

Put static files (resume PDF, profile image, project banners) in `public/`.
Sections without content are hidden; nothing is invented. Set the page title/description in `index.html`.
The contact section displays the email, phone, and social links configured in `profile.ts`.

## Publishing on GitHub Pages

The GitHub Actions workflow builds this app and deploys `dist/` to GitHub Pages. Make the `PriteshPatil097/qa-portfolio` repository public, push to its `main` branch, then set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The first successful deployment will publish the site at `https://priteshpatil097.github.io/qa-portfolio/`.
