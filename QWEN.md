# Next.js Portfolio Project

## Project Overview

This is a Next.js 16 portfolio website built with React 19, designed to showcase a developer's projects, skills, and contact information. The project features a modern, responsive design with animations powered by Framer Motion and styling with Tailwind CSS. It includes dark mode support and interactive elements for an engaging user experience.

The site follows the Next.js App Router pattern and includes:
- Animated sections using Framer Motion for smooth transitions
- Skill bars with animated progress indicators
- Project cards with hover effects
- A responsive layout that works across devices
- Gradient color schemes and modern UI components

## Project Structure

- `/app`: Contains the main application pages and layout using the Next.js App Router
- `/public`: Serves static assets like images and icons
- `package.json`: Defines dependencies and scripts
- `next.config.mjs`: Next.js configuration with React Compiler enabled
- `tailwind.config.js`: Tailwind CSS configuration
- `jsconfig.json`: JavaScript path aliases configuration

## Building and Running

### Prerequisites
- Node.js (version that supports Next.js 16)

### Installation
```bash
npm install
```

### Development
To start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application. The page will auto-update as you edit files.

### Production
To build the application for production:
```bash
npm run build
```

To start the production server:
```bash
npm run start
```

### Additional Commands
- `npm run lint`: Run ESLint to check for code issues

## Development Conventions

### Coding Style
- Uses modern React with functional components and hooks
- Implements Tailwind CSS for styling with utility-first approach
- Leverages Framer Motion for animations and interactive elements
- Follows Next.js best practices for the App Router
- Includes dark mode support with CSS variables

### Component Structure
- Reusable components for sections like projects and skills
- Animated components for enhanced user experience
- Responsive design patterns throughout

### Dependencies
- Next.js 16 (with App Router)
- React 19
- Framer Motion for animations
- Tailwind CSS for styling
- React Icons for iconography
- React Intersection Observer for scroll animations
- React Compiler for performance optimization

## Key Files
- `app/page.js`: Main page component with hero section, projects, and skills
- `app/layout.js`: Root layout component
- `app/globals.css`: Global styles with Tailwind directives
- `tailwind.config.js`: Configuration for Tailwind CSS
- `next.config.mjs`: Next.js configuration with React Compiler enabled