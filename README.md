# Student Records Manager — Frontend

A React interface for managing student records, connected to a FastAPI + SQL Server backend. Supports adding, viewing, editing, and deleting students through a styled data table.

# Tech Stack

- React (via Vite)
- Fetch API for communicating with the backend
- Plain CSS (no framework) — custom navy/gold theme

# Features

- Live-updating table of student records (ID, name, age, field)
- Add new students via a form
- Edit existing students in place (reuses the same form)
- Delete students with a single click
- Record count and empty-state messaging for a polished feel

# Project Structure

student-frontend/
src/
App.jsx # main component: state, API calls, table UI
App.css # styling
main.jsx # React entry point
index.html
vite.config.js

# Setup

     1. Prerequisites

- Node.js and npm
- The [backend API](https://github.com/baby-driver352/student-records-backend) running locally at `http://127.0.0.1:8000`
  2.  Install dependencies

//bash
npm install

     3. Configure the API URL

In `src/App.jsx`, the backend URL is set here:

//js
const API_URL = 'http://127.0.0.1:8000';

Update this if your backend runs on a different host or port.

     4. Run the dev server

//bash
npm run dev

The app will be available at `http://localhost:5173` (or the next available port, e.g. `5174`).

# Notes

- The backend must have CORS configured to allow requests from this frontend's origin (see the backend's `main.py`).
- This project uses plain `fetch` calls with no external state-management library — all data lives in React's built-in `useState`.

# Related

- Backend repo: [student-records-backend](https://github.com/baby-driver352/student-records-backend)
