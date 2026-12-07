# Prince Namdev — React Portfolio

A React + Vite portfolio. No Python/Express backend is required for the normal portfolio links or the contact form included here.

## Run the project

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Where to edit your portfolio

Most portfolio content is in **`src/data/site.js`**. Edit the `profile` object first, then update the arrays below it:

- `profile`: name, role, headline, intro, email, phone, location, GitHub, LinkedIn, college, CGPA and resume path.
- `techLogos`: technology names shown below the hero section.
- `heroStats` and `stats`: the quick facts and numbers.
- `bio`: About Me paragraphs.
- `skillGroups`: skill cards and proficiency values.
- `projects`: project title, category, year, description, technologies, image, live demo and GitHub links.
- `education`: college and school details.
- `certifications`: certificate name, issuer, date and credential ID.
- `internships`: role, company, duration and work details.
- `achievements`: awards and achievements.
- `resumeHighlights`: points shown beside the resume buttons.

Also update the page title and description in **`index.html`** if you change your name or professional headline.

## Contact options

- The email address shown in Contact is a normal `mailto:` link. Clicking it opens the visitor's configured email application.
- The contact form prepares an email containing the visitor's name, email, subject and message. The visitor's email application opens; they must press **Send** to deliver it.
- This version does not store messages and does not send emails silently. If you want a form that sends directly without opening the visitor's email application, connect an email service such as EmailJS and configure its public/service/template IDs.
- Optional phone number is clickable using `tel:`. GitHub and LinkedIn are normal external links.

## Add your own images and resume

- Replace `public/img/hero-portrait.png` and `public/img/about-portrait.png` with your own suitable images (keep the same filenames, or update the image paths in `src/App.jsx`). The included photos are template images, not your personal photos.
- Put your own PDF resume at **`public/resume.pdf`**. The Resume buttons already point to `/resume.pdf`.
- Replace project preview images in `public/img/` or change the `image` values in `src/data/site.js`.

## Important

Template sample values are clearly marked in `src/data/site.js`. Replace college/school, CGPA, certificate, internship, achievement, contact and project details with accurate information before publishing. The backend scripts were removed because this portfolio does not need a custom backend for its current features.
