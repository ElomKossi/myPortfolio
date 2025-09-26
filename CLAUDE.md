# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

| Command | Action |
|---------|--------|
| `pnpm install` | Install dependencies |
| `pnpm run dev` | Start development server at localhost:4321 |
| `pnpm run build` | Build production site (includes astro check) |
| `pnpm run preview` | Preview production build locally |
| `astro check` | Run TypeScript and content validation |

## Architecture Overview

This is an **Astro Theme Cody** portfolio/blog site built with:
- **Astro v4** with MDX support
- **TailwindCSS** with custom CSS variables for theming
- **Multi-language support** (English/Spanish) via Astro i18n
- **Content Collections** for type-safe blog posts and projects
- **PageFind** for search functionality (postbuild step)

### Key Directories

- `src/content/` - Content collections with Zod schemas
  - `blog/` - Blog posts (en/, es/ subdirs for i18n)
  - `project/` - Project showcases (en/, es/ subdirs for i18n)
- `src/pages/[lang]/` - Dynamic language routing
- `src/components/` - Reusable Astro components
- `src/layouts/` - Page layouts (Base, BlogPost, Project, etc.)
- `src/utils/` - Utility functions for dates, i18n, posts, etc.
- `src/i18n/` - Translation files (ui.ts, nav.ts)

### Configuration Files

- `src/consts.ts` - Site config, social links, nav links, author info
- `src/content/config.ts` - Content collection schemas
- `astro.config.mjs` - Astro configuration with MDX, sitemap, tailwind
- `tailwind.config.mjs` - Custom theme colors via CSS variables

### Content Management

**Blog Posts** (`src/content/blog/`):
- Support frontmatter: title, description, pubDate, heroImage, tags, series, draft, order, hide
- Can be pinned (order: 1-5) and hidden from pagination
- Use Content Collections with Zod validation

**Projects** (`src/content/project/`):
- Include stack (tech icons), platform/website/github links
- Support draft and pinning functionality

### Theming & Styling

- Uses CSS variables for theme colors (defined in global.css)
- Dark/light mode toggle via Tailwind classes
- Custom typography plugin for markdown content
- Catppuccin syntax highlighting themes

### Multi-language Support

- Default locale: English (`en`)
- Supported: English (`en`), Spanish (`es`)
- Language routing via `[lang]` dynamic routes
- Content organized in language subdirectories
- Translation keys in `src/i18n/`

### Build Process

The build includes:
1. Astro type checking
2. Static site generation
3. PageFind search index generation (postbuild)
4. Sitemap and RSS feed generation