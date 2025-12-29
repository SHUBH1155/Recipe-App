# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Recipe App
 $ -- Overview

This is a dynamic Recipe Application where users can browse, search, and filter recipes by different categories. The app fetches data from a public meals API and provides a responsive user interface built with React.

Browse and discover delicious recipes
Search recipes by name or ingredients
Filter recipes by category
Responsive design for both mobile and desktop

 $ --Features & Technology
  Features:

Recipe listings with images and descriptions
Search bar with debounce for better performance
Category filters to narrow down recipe choices
Optional favorite recipes management
Loading indicators while fetching data

  Technology Used:

React.js (functional components and hooks)
CSS / Tailwind CSS for styling
Public Meals API for recipe data
Context API for state management


