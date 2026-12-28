# TaskFlow — React Task Manager

A simple task management application built with **React**. TaskFlow helps organize daily tasks by date, track completion, and view overall progress through a dashboard.

This project is part of my hands-on learning journey with React, JavaScript, component-based UI development, and client-side routing.

## Tech Stack

- **React 19** — UI and component-based development
- **JavaScript (ES6+)** — application logic
- **Tailwind CSS 4** — styling
- **React Router 7** — client-side navigation
- **Vite** — development server and build tool

## Project Structure

```text
react-task-manager/
├── public/
│   ├── App.jsx
│   ├── Child.jsx
│   ├── Parent.jsx
│   ├── favicon.svg
│   ├── icons.svg
│   └── index.css
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── TaskCard.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── NotFound.jsx
│   │   ├── TaskDetails.jsx
│   │   └── Tasks.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ankita586/react-task-manager.git
cd react-task-manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal to use the application.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

## State Management

Task data is currently managed with React's `useState` and shared between the Dashboard and Tasks pages through props. The data is held in memory, so tasks reset when the page is refreshed.

## Learning by Building

I am developing this project incrementally to understand how React concepts work together in a practical application—from components and state to routing and user interactions.
