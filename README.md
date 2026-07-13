# Reusable Single-Page CV Portfolio

A simple, modern, responsive, and reusable portfolio template built with HTML, CSS, and JavaScript.

## Features

- Single-page layout
- Responsive design
- Smooth scrolling
- Mobile navigation
- About, education, skills, experience, projects, and contact sections
- Social media links
- Resume download button
- Easy profile customization
- GitHub Pages compatible
- No backend or database required

## Folder Structure

```text
reusable-cv-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── profile-data.js
│   └── script.js
├── assets/
│   ├── profile-placeholder.svg
│   └── resume.pdf
└── README.md
```

## How to Customize

Open:

```text
js/profile-data.js
```

Change:

- Name
- Profession
- Introduction
- Email
- Phone
- Location
- About description
- Education
- Skills
- Experience
- Projects
- Social media links
- Theme color

Replace:

```text
assets/profile-placeholder.svg
```

with the person's profile image.

You can use JPG, PNG, WebP, or SVG. After replacing it, update this property:

```javascript
profileImage: "assets/your-photo.jpg"
```

Place the person's resume at:

```text
assets/resume.pdf
```

## Run Locally

You can open `index.html` directly in a browser.

For a local development server, use the VS Code Live Server extension.

## GitHub Pages Deployment

1. Create a GitHub repository.
2. Upload all files.
3. Open the repository settings.
4. Go to **Pages**.
5. Select **Deploy from a branch**.
6. Choose the `main` branch and `/root`.
7. Save.

Your site will be available at:

```text
https://your-username.github.io/repository-name/
```

## Notes

- The Font Awesome icons and Google Font require internet access.
- Replace the sample GitHub and LinkedIn URLs before deployment.
- Replace `assets/resume.pdf` with the actual resume.
