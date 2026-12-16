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
Empty sections show a placeholder; nothing is invented. Set the page title/description in `index.html`.
The contact form opens the visitor's email app (mailto) using `profile.email`. For server-side delivery, connect a service like Formspree in `Contact.tsx`.

## Publishing on GitHub Pages

The repository includes a GitHub Actions workflow that builds this app and deploys `dist/` to GitHub Pages. Push this workspace to the `main` branch of the public `PriteshPatil097/Work` repository, then set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The first successful workflow deployment will publish the site at `https://priteshpatil097.github.io/Work/`.
