# UserHub — People Directory

A modern Angular 19 application that fetches and displays users from an external API with a premium dark glassmorphism UI.

## Features

- **User Directory** — Fetches and displays users from a REST API
- **Search & Filter** — Real-time filtering by name, company, email, or location
- **Loading States** — Skeleton loaders while data is being fetched
- **Error Handling** — Graceful error state with retry functionality
- **Responsive Design** — Adapts seamlessly to mobile, tablet, and desktop
- **Premium UI** — Dark theme with glassmorphism cards, gradient accents, and smooth animations

## Tech Stack

- **Angular 19** — Standalone components, signals, new control flow (`@if`, `@for`)
- **TypeScript** — Strongly typed models and services
- **SCSS** — Custom design system with CSS variables
- **HttpClient** — API integration via Angular's HTTP module

## Project Structure

```
src/app/
├── models/
│   └── user.model.ts          # User interface
├── services/
│   └── user.service.ts        # API service
├── components/
│   ├── user-card/             # Individual user card component
│   └── user-list/             # User grid with search, loading, error states
├── app.ts                     # Root component
├── app.html                   # App shell template
├── app.scss                   # App shell styles
└── app.config.ts              # App configuration
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Build for production
ng build
```

Navigate to `http://localhost:4200/` after starting the dev server.

## API

Uses [Beeceptor Fake JSON API](https://fake-json-api.mock.beeceptor.com/users) for user data.
