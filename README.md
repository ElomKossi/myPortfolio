# Elom KOSSI - Portfolio

A professional portfolio website built with Astro v4, showcasing my experience as a Software Engineer specializing in Cloud & DevOps technologies.

![Portfolio Preview](https://via.placeholder.com/800x400/dd7878/ffffff?text=Portfolio+Preview)

## 🚀 Overview

This portfolio website presents my professional journey, technical skills, and experience in cloud infrastructure, MLOps, and DevOps practices. Built with modern web technologies for optimal performance and accessibility.

## ✨ Features

- **Modern Tech Stack**: Astro v4 with TypeScript
- **Responsive Design**: TailwindCSS with dark/light mode support
- **Multi-language**: English and French localization
- **Contact Form**: Working contact form with Formspree integration
- **SEO Optimized**: Semantic HTML, meta tags, and sitemap
- **Performance First**: Fast loading and optimized assets
- **Accessibility**: WCAG compliant design

## 📋 Sections

### 🏠 About
Personal introduction with core competencies:
- Cloud Architecture
- Infrastructure as Code
- CI/CD Automation
- Security & Compliance
- Monitoring & Alerts
- LLM Infrastructure

### 💼 Experience
Detailed professional history including:
- **EDF (CBTW)** - Software Engineer (2024-Present)
- **CBTW** - Software Engineer (Jan-Jun 2024)
- **Orange Caraïbe (Atos)** - Software Engineer (2022-2023)
- **Atos** - Software Engineer (2022)

### 🎓 Education
Academic background and certifications

### 🏆 Certifications
Professional credentials including:
- Google Cloud Professional Cloud Architect
- Certified Kubernetes Administrator (CKA)
- HashiCorp Certified: Terraform Associate

### 🛠️ Skills
Technical competencies organized by categories:
- Languages: Python, JavaScript, Go, Shell
- Cloud Providers: GCP, AWS
- Infrastructure as Code: Terraform, Ansible, Packer, Helm
- CI/CD Tools: GitLab CI, Jenkins, Argo CD, Cloud Build
- Containers & Orchestration: Docker, Kubernetes, GKE, Istio
- Data Engineering: BigQuery, DataFlow, Apache Kafka

### 📬 Contact
Contact form with direct email integration

## 🛠️ Development

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Installation
```bash
git clone https://github.com/elomkossi/portfolio.git
cd portfolio
pnpm install
```

### Development Server
```bash
pnpm run dev
```
Visit `http://localhost:4321`

### Build
```bash
pnpm run build
```

### Preview Production Build
```bash
pnpm run preview
```

## 📁 Project Structure

```
├── public/
│   ├── favicon.png
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   └── SocialMediaLinksWithContact.astro
│   ├── layouts/
│   │   └── Base.astro
│   ├── pages/
│   │   ├── en/
│   │   │   ├── index.astro (About)
│   │   │   ├── skills.astro
│   │   │   ├── experience.astro
│   │   │   ├── certifications.astro
│   │   │   ├── education.astro
│   │   │   └── contact.astro
│   │   └── fr/ (French translations)
│   ├── styles/
│   │   └── global.css
│   ├── i18n/
│   │   ├── nav.ts
│   │   └── ui.ts
│   └── utils/
├── astro.config.mjs
└── tailwind.config.mjs
```

## 🌐 Deployment

This site is optimized for deployment on:
- **Netlify** (recommended)
- **Vercel**
- **GitHub Pages**
- **Any static hosting provider**

### Environment Variables
For the contact form to work, configure Formspree:
1. Create account at [formspree.io](https://formspree.io)
2. Update the form action in contact pages with your endpoint

## 🎨 Customization

### Theme Colors
Colors are defined in `src/styles/global.css` using CSS variables:
- Light mode: `--theme-accent: #dd7878` (red/pink)
- Dark mode: `--theme-accent: #93e1d4` (teal)

### Content Updates
- **Personal info**: Update `src/consts.ts`
- **Social links**: Modify `SOCIAL_LINKS` in `src/consts.ts`
- **Navigation**: Edit `src/i18n/nav.ts`
- **Resume**: Replace `public/resume.pdf`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contact

**Elom KOSSI**
- 📧 Email: [elom.kossi@icloud.com](mailto:elom.kossi@icloud.com)
- 💼 LinkedIn: [linkedin.com/in/elomkossi](https://linkedin.com/in/elomkossi)
- 🐙 GitHub: [github.com/elomkossi](https://github.com/elomkossi)

---

🤖 *Built with [Claude Code](https://claude.ai/code)*