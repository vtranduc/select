# SaaS Dashboard - React + Tailwind CSS

A modern, responsive SaaS dashboard built with React, TypeScript, and Tailwind CSS. This project demonstrates clean, scalable UI components for data-heavy applications.

## Features

- **Data Table with Filtering & Search**: Displays user data with real-time search and role/status filtering
- **Summary Cards with Charts**: Key metrics visualization with trend indicators
- **Responsive Sidebar Navigation**: Clean navigation with active state highlighting
- **Mobile-First Design**: Fully responsive across all device sizes
- **Accessibility**: ARIA labels and keyboard navigation support

## Components

### Data Table

- Real-time search functionality
- Role and status filtering
- Responsive design with horizontal scroll on mobile
- Status and role badges with color coding

### Summary Cards

- Key metrics display with change indicators
- Simple bar chart visualization
- Responsive grid layout

### Sidebar Navigation

- Clean, modern design
- Active state highlighting
- User profile section

## Tech Stack

- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **PostCSS** for CSS processing

## Development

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

## Deployment

This project is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

The project includes a `vercel.json` configuration file for optimal deployment settings.

## Project Structure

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

## Design Principles

- **Reusability**: Components are designed to be easily reusable across the application
- **Scalability**: Clean architecture supports easy feature additions
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Performance**: Optimized rendering with React hooks and memoization
- **Responsiveness**: Mobile-first design approach
