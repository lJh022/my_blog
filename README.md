# My Personal Blog

A modern, fast blog built with Next.js 14, MDX, and Tailwind CSS.

## Features

- ⚡ **Fast & Modern** - Built with Next.js 14 App Router
- 📝 **MDX Support** - Write posts in Markdown with JSX components
- 🎨 **Beautiful Design** - Clean, minimal UI with dark mode support
- 📱 **Responsive** - Works great on all devices
- 🔍 **SEO Friendly** - Built-in metadata and OpenGraph support
- 🚀 **Static Generation** - Pre-rendered pages for optimal performance

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Adding Blog Posts

Blog posts are Markdown Extended (`.mdx`) files stored in `src/app/blog/posts/`.

### Create a New Post

1. Create a new `.mdx` file in `src/app/blog/posts/`
2. Add frontmatter at the top:

```yaml
---
title: "Your Post Title"
date: "2026-01-17"
description: "A brief description for the homepage"
---

# Your content here

Write your post in Markdown!
```

3. The filename becomes the URL slug:
   - `hello-world.mdx` → `/blog/hello-world`

### Supported Markdown Features

- Headings (`#`, `##`, `###`)
- Lists (bulleted and numbered)
- Code blocks with syntax highlighting
- Bold and italic text
- Links and images
- Blockquotes (`> Quote`)
- And more!

### Example Post

```mdx
---
title: "My First Post"
date: "2026-01-17"
description: "Getting started with my new blog"
---

## Introduction

Welcome to my blog! Here's some code:

```typescript
function hello() {
  console.log("Hello, world!");
}
```

### Things I've Learned

1. Next.js is awesome
2. MDX is powerful
3. Tailwind CSS makes styling easy

Thanks for reading!
```

## Customization

### Change Blog Title

Edit `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: {
    default: "Your Blog Name",
    template: "%s | Your Blog Name",
  },
  description: "Your blog description",
};
```

### Customize Colors

Edit `src/app/globals.css` - the design uses Tailwind's zinc color palette. Change `zinc` to any Tailwind color (slate, neutral, gray, stone).

### Add Custom Components

1. Create a component in `src/components/`
2. Import and use it in your `.mdx` files:

```tsx
// src/components/Alert.tsx
export function Alert({ type, children }) {
  return (
    <div className={`alert alert-${type}`}>
      {children}
    </div>
  );
}
```

```mdx
---
title: "Using Components"
---

import { Alert } from '@/components/Alert';

<Alert type="info">This is a custom component!</Alert>
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy!

### Other Platforms

This blog can be deployed anywhere that supports Next.js:
- Netlify
- Railway
- Render
- Cloudflare Pages
- Your own VPS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Typography plugin
- **Content**: MDX (Markdown + JSX)
- **Fonts**: Geist Sans & Geist Mono (Vercel)
- **Language**: TypeScript

## Project Structure

```
my-blog/
├── src/
│   ├── app/
│   │   ├── blog/
│   │   │   ├── posts/          # Your blog posts (.mdx files)
│   │   │   └── [slug]/         # Dynamic post page
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Homepage (blog list)
│   ├── components/             # Reusable components
│   └── lib/
│       └── posts.ts            # Post reading utilities
├── public/                     # Static assets
├── next.config.ts              # Next.js config
├── tailwind.config.ts          # Tailwind config
└── package.json
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MDX Documentation](https://mdxjs.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## License

MIT - feel free to use this as a template for your own blog!
