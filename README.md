# Secure Patient Records

A modern, secure patient records management system built with React 18 + Vite.

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool
- **React Router v6** — Client-side routing
- **React Hook Form** — Form handling & validation
- **Axios** — HTTP client (with JWT interceptor)

## Quick Start

```bash
npm install
npm run dev
```

The app will open at `http://localhost:5173`.

## Demo Credentials

| Email               | Password  |
|---------------------|-----------|
| admin@hospital.com  | admin123  |

## Project Structure

```
src/
├── main.jsx                 # App entry point
├── App.jsx                  # Route definitions
├── index.css                # Global styles & CSS variables
├── context/
│   └── AuthContext.jsx      # JWT auth state management
├── routes/
│   └── ProtectedRoute.jsx   # Auth guard for protected routes
├── services/
│   └── api.js               # Axios instance + mock API layer
├── components/
│   └── Navbar.jsx           # Top navigation bar
└── pages/
    ├── LoginPage.jsx        # Login form
    ├── Dashboard.jsx        # Stats overview + recent patients
    ├── PatientList.jsx      # Searchable patient table
    ├── PatientDetail.jsx    # Single patient record view
    └── PatientForm.jsx      # Add / Edit patient form
```

## Environment Variables

Create a `.env` file in the root:

```
VITE_API_URL=http://localhost:5000/api
```

## Switching to a Real API

The mock API layer in `src/services/api.js` exports functions that return Promises.  
To connect a real backend, replace the `mockApi` calls with the commented-out `api.get/post/put/delete` equivalents — no other changes needed.

## Available Scripts

| Command           | Description                  |
|--------------------|------------------------------|
| `npm run dev`      | Start development server     |
| `npm run build`    | Production build             |
| `npm run preview`  | Preview production build     |
