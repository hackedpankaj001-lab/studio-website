# [STUDIO NAME] - Creative Studio Website

A production-ready, multi-page landing website for a creative studio, filmmaker, actor, or producer personal brand.

## Features

- **6 Fully Responsive Pages**
  - Home with hero, featured work, services preview, stats, testimonials, and contact CTA
  - About with bio, values, skills, and timeline
  - Services with 9 service cards and process explanation
  - Portfolio with featured projects and filterable grid
  - Testimonials with client feedback and ratings
  - Contact with form and FAQ

- **Design & UX**
  - Light/Dark mode toggle (amber/gold theme)
  - Professional warm light mode, cinematic dark mode
  - Mobile-first responsive design
  - Subtle Framer Motion animations
  - shadcn/ui components
  - Tailwind CSS v4 styling
  - Gradient accents and rounded cards

- **Technical Stack**
  - Next.js 14 (App Router)
  - TypeScript
  - Tailwind CSS
  - Framer Motion
  - shadcn/ui components
  - SEO-optimized with metadata
  - Open Graph tags for social sharing

## Project Structure

```
studio-website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── services/page.tsx  # Services page
│   ├── portfolio/page.tsx # Portfolio page
│   ├── testimonials/page.tsx # Testimonials page
│   ├── contact/page.tsx   # Contact page
│   ├── layout.tsx         # Root layout with navigation & footer
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── navigation.tsx    # Sticky navigation with mobile menu
│   ├── footer.tsx        # Site footer
│   ├── animations.tsx    # Framer Motion animation wrappers
│   ├── section-header.tsx # Reusable section headers
│   └── page-header.tsx   # Page header component
├── lib/                  # Utilities and data
│   ├── utils.ts         # Utility functions (cn)
│   └── data.ts          # All content data
├── public/              # Static assets
└── config files         # Next.js, Tailwind, TypeScript configs
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm

### Installation

1. Clone or navigate to the project directory
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

## Customization

### Brand Placeholders

Replace all placeholder values in `lib/data.ts`:

- `[STUDIO NAME]` - Your studio or brand name
- `[PERSON NAME]` - Your name
- `[CITY / COUNTRY]` - Your location
- `[EMAIL]` - Your email address
- `[PHONE]` - Your phone number
- `[INSTAGRAM]`, `[TWITTER/X]`, `[IMDB]`, `[YOUTUBE]` - Social media URLs

### Content Updates

- **Services**: Edit `SERVICES` array in `lib/data.ts`
- **Portfolio**: Edit `PORTFOLIO_ITEMS` array in `lib/data.ts`
- **Testimonials**: Edit `TESTIMONIALS` array in `lib/data.ts`
- **FAQ**: Edit `FAQ` array in `lib/data.ts`
- **Stats**: Edit `STATS` array in `lib/data.ts`
- **Timeline**: Edit `TIMELINE` array in `lib/data.ts`

### Styling

The design system uses CSS variables in `app/globals.css`:

- Modify color values in the `:root` section
- All components will automatically update

## SEO Configuration

Metadata is configured in `app/layout.tsx` for global SEO and individual page files for page-specific SEO.

Key SEO elements included:
- Title templates
- Meta descriptions
- Open Graph tags
- Twitter cards
- Robots configuration
- Structured icons and manifest

## Deployment

This project is fully configured and ready for Vercel deployment:

### Quick Deploy (Recommended)

1. Push this repository to GitHub/GitLab/Bitbucket
2. Go to [Vercel](https://vercel.com) and click "New Project"
3. Import your repository
4. Add environment variable: `NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app`
5. Click "Deploy"

### Manual Deploy

```bash
npm install -g vercel
vercel --prod
```

### Deployment Files
- `vercel.json` - Vercel configuration
- `.env.example` - Environment variables template
- `DEPLOYMENT.md` - Detailed deployment guide

### Features for Production
- Optimized build configuration
- Bundle size analysis (`npm run analyze`)
- SEO metadata and Open Graph tags
- Performance optimizations
- Error handling and 404 pages

Also deployable on:
- Netlify
- AWS Amplify
- Any platform supporting Next.js

## Performance

- Optimized for Core Web Vitals
- Mobile-first responsive design
- Accessibility-ready structure
- Fast load times with Next.js optimization

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - Feel free to use for personal or commercial projects.

## Support

For questions or customization requests, refer to the Next.js documentation or reach out through the contact form.
