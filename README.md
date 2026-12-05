# Thoulath Irfana M — Interactive Portfolio

A responsive React and Vite portfolio presenting Thoulath's education, technical interests, internship experience, projects, hackathon participation and contact links.

## Run locally

```sh
npm install
npm run dev
```

## Quality checks

```sh
npm run lint
npm run build
```

## Portfolio features

- Searchable, category-filtered skills, projects and learning records.
- Project detail dialogs with keyboard focus management.
- Expandable academic and experience timeline.
- Dedicated SAS Hackathon decision-workflow feature.
- Keyboard-accessible quick navigation (`Ctrl/Cmd+K`).
- Persistent dark/light themes, scroll progress and reduced-motion support.
- Responsive navigation, resume links and a mailto contact fallback.

## Assets and content

- The hero uses the existing profile photograph at `src/assets/profile.jpeg`.
- Resume downloads use `public/Professional_Resume.pdf`.
- Project cards use original SVG illustrations in `public/projects/`; these are illustrations, not project screenshots.
- No certificate image files were present in the supplied assets, so learning records are searchable text entries rather than a document-preview gallery.
- Contact form submission opens a prefilled email in the visitor's configured mail application; no email service or environment variables are configured.
- Update the relative Open Graph image URL in `index.html` to an absolute URL when the portfolio's public domain is known.
