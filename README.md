## Simona Singh — React Portfolio (MERN)

Modern, animated portfolio built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **React Three Fiber**.

### Tech

- **UI**: React, Tailwind CSS
- **Motion**: Framer Motion
- **3D**: React Three Fiber + Drei (lazy loaded)

### Theme

- **Background**: dark green
- **Text**: beige

You can tweak colors in `src/index.css` (\`--bg\`, \`--text\`, etc.).

### Run locally

```bash
cd react-portfolio
npm install
npm run dev
```

### Build / Deploy

```bash
npm run build
```

Deploy the generated `dist/` folder to **Netlify** or **Vercel**.

### Update your details

Edit `src/data/profile.js`:

- name, role, links
- projects
- education / experience
- GitHub username (via `contact.github`)

### Resume download

Replace `public/resume.txt` with your real resume PDF and set `contact.resumeUrl` to `/resume.pdf`.
