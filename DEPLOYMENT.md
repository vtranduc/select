# Deployment Guide

## Quick Deployment Options

### Option 1: Vercel (Recommended)

1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Click "New Project"
5. Import your GitHub repository
6. Vercel will automatically detect it's a Vite project and deploy
7. Your app will be live at `https://your-project-name.vercel.app`

### Option 2: Netlify

1. Push this code to a GitHub repository
2. Go to [netlify.com](https://netlify.com)
3. Sign in with GitHub
4. Click "New site from Git"
5. Choose your repository
6. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Deploy!

### Option 3: GitHub Pages

1. Push to GitHub
2. Go to repository Settings > Pages
3. Source: GitHub Actions
4. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Features

✅ **Data Table with Filtering & Search**

- Real-time search across name and email
- Role and status filtering
- Responsive design with mobile scroll
- Color-coded badges for status and roles

✅ **Summary Cards with Charts**

- Key metrics with trend indicators
- Simple bar chart visualization
- Responsive grid layout
- Change percentage with directional arrows

✅ **Sidebar Navigation**

- Clean, modern design
- Active state highlighting
- User profile section
- Mobile-responsive

✅ **Accessibility & Performance**

- ARIA labels for screen readers
- Keyboard navigation support
- TypeScript for type safety
- Mobile-first responsive design
- Optimized React rendering

## Technical Stack

- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for fast development and building
- **PostCSS** for CSS processing
- **ESLint** for code quality

## File Structure

```
src/
├── components/          # Reusable UI components
│   ├── DataTable.tsx    # Data table with filtering
│   ├── SummaryCard.tsx  # Metric cards with charts
│   └── Sidebar.tsx      # Navigation sidebar
├── data/               # Mock data
│   └── mockData.ts     # Sample data for components
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared types
└── App.tsx             # Main application component
```

The project is production-ready and includes all necessary configuration files for deployment.
