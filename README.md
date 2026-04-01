# Public API Data Viewer

A React JS application that fetches and displays user data from a public API using Axios. This project demonstrates asynchronous data handling, component-based architecture, and responsive UI design with light/dark mode support.

## Project Overview

This application fetches user data from the JSONPlaceholder API and displays it in a dynamic, responsive grid layout. It includes features such as loading states, error handling with fallback mechanisms, and theme switching between light and dark modes.

## Technologies Used

- React JS (v18.2.0)
- Axios (v1.6.0)
- Vite (Build Tool)
- CSS3 (Custom Properties, Grid, Flexbox)

## Features

- Fetch and display user data from public API
- Responsive grid layout that adapts to different screen sizes
- Loading state with animated spinner
- Error handling with retry and fallback options
- Light and dark mode toggle with persistence
- User cards with detailed information display
- Smooth animations and transitions
- Statistics bar showing data status

## Installation

1. Clone or download the project files

2. Navigate to the project directory:
```bash
cd public-api-viewer
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit:
```
http://localhost:5173
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
public-api-viewer/
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── App.css
    └── components/
        ├── UserCard.jsx
        ├── UserCard.css
        ├── ThemeToggle.jsx
        └── ThemeToggle.css
```

## API Integration

**Endpoint:** https://jsonplaceholder.typicode.com/users

**Method:** GET

**Primary Library:** Axios

**Fallback:** Native Fetch API

The application uses Axios as the primary method for fetching data. If Axios encounters an error, users can switch to the native Fetch API as a fallback mechanism.

## Requirements Fulfilled

1. Fetch data from a public API using Axios
2. Use useEffect for API calls
3. Display fetched data dynamically
4. Show loading state while fetching data
5. Handle error states gracefully
6. Organize API logic inside components

## Component Details

### App.jsx
Main application component that handles:
- API data fetching logic
- Theme state management
- Error handling and fallback mechanisms
- Loading state management
- Overall layout structure

### UserCard.jsx
Reusable component that displays:
- User name and username
- Email address
- Phone number
- Company name
- City location
- User status indicator

### ThemeToggle.jsx
Theme switcher component that provides:
- Light/Dark mode toggle
- Visual indicator of current theme
- Persistent theme preference using localStorage

## Styling Features

- CSS Custom Properties (Variables) for theming
- Gradient backgrounds
- Responsive grid layout using CSS Grid
- Flexbox for component alignment
- Smooth transitions and hover effects
- Mobile-first responsive design
- Box shadows for depth
- Border radius for modern aesthetics

## State Management

The application manages the following states:
- `users`: Array of fetched user data
- `loading`: Boolean indicating loading state
- `error`: Error message string or null
- `theme`: Current theme (light/dark)
- `useFallback`: Boolean to switch between Axios and Fetch

## Error Handling

The application implements comprehensive error handling:
- Network error detection
- API timeout handling (10 seconds)
- Request cancellation using AbortController
- Fallback mechanism to native Fetch API
- User-friendly error messages
- Retry functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Learning Outcomes

1. Axios integration in React applications
2. useEffect lifecycle hook understanding
3. Asynchronous data handling with async/await
4. Error and loading state management
5. API-driven UI rendering
6. Component composition and reusability
7. CSS Custom Properties for theming
8. Responsive web design principles
9. localStorage for data persistence
10. Modern JavaScript (ES6+) features

## Assignment Information


**Title:** Public API Data Viewer (React JS)

## Author

Eissa Iqbal

## Acknowledgments

- JSONPlaceholder for providing the test API
- React JS documentation
- Axios library documentation
- Vite build tool documentation