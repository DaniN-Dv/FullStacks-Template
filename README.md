# React + Flask Full-Stack Boilerplate

A clean, light, and modern full-stack template featuring a React frontend (powered by Vite) and a Python Flask backend (with SQLAlchemy database models and migrations).

This boilerplate is completely free of external branding or watermarks, making it an ideal starting point for your custom full-stack web applications.

---

## Tech Stack

- **Frontend:** React, React Router (v6), Context API / Custom Reducer Pattern, Vite, Bootstrap 5, FontAwesome 6.
- **Backend:** Python, Flask, Flask-SQLAlchemy (ORM), Flask-Migrate (Alembic database migrations), Flask-Admin, Flask-CORS, Flask-JWT-Extended.
- **Deployment:** Ready for deployment on platforms like Render or Heroku (includes `Procfile` and `render.yaml`).

---

## Project Structure

```text
├── dist/                  # Compiled frontend files (generated on build)
├── migrations/            # Database migrations (Alembic files)
├── public/                # Static assets for the React application
│   └── vite.svg           # Application favicon/logo
├── src/
│   ├── api/               # Flask backend codebase
│   │   ├── admin.py       # Flask-Admin setup and view mapping
│   │   ├── commands.py    # Custom Flask CLI commands
│   │   ├── models.py      # SQLAlchemy database models
│   │   ├── routes.py      # API endpoints and logic
│   │   └── utils.py       # Helper functions and exceptions
│   ├── app.py             # Flask application entry point
│   ├── wsgi.py            # WSGI production server script
│   └── front/             # React frontend codebase
│       ├── components/    # Reusable frontend components
│       ├── hooks/         # Custom React hooks (state/reducer context)
│       ├── pages/         # Page components / Views
│       ├── index.css      # Global CSS styles
│       ├── main.jsx       # React application entry point
│       ├── routes.jsx     # Frontend routing setup
│       └── store.js       # Global state reducer and initial store
├── .env.example           # Example environment variables file
├── .eslintrc              # ESLint configuration
├── .gitignore             # Git ignore file
├── package.json           # Node dependencies and scripts
├── Pipfile                # Python dependencies (for Pipenv)
├── Procfile               # Deployment server settings
├── pycodestyle.cfg        # Python style settings
├── requirements.txt       # Python dependencies (alternative to Pipenv)
└── vite.config.js         # Vite configuration
```

---

## Installation & Setup

### 1. Prerequisites
Ensure you have the following installed on your local machine:
- Node.js (v20 or higher)
- Python (v3.10 or higher)
- Pipenv (recommended for Python environment management)

### 2. Clone and Setup Environment
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Open the `.env` file and configure your environmental variables (e.g., your database connection string and API key).

### 3. Frontend Installation
Install the frontend node dependencies:
```bash
pnpm install
```

### 4. Backend Installation
Create a virtual environment and install backend dependencies using Pipenv:
```bash
pipenv install
```
Alternatively, if you prefer using standard `pip`:
```bash
pip install -r requirements.txt
```

---

## Running the Application

For the best development experience, run the frontend and backend in separate terminals:

### 1. Start the Flask Backend API
Using Pipenv:
```bash
pipenv run start
```
Or directly with Python:
```bash
python src/app.py
```
The API server will start on `http://localhost:3001`. You can access the API endpoints (e.g., `http://localhost:3001/api/hello`) or the Admin Panel at `http://localhost:3001/admin`.

### 2. Start the React Frontend
In a new terminal tab/window:
```bash
pnpm dev
```
The React development server will start on `http://localhost:3000`. It will automatically proxy API requests to your backend running on port `3001`.

---

## Database Migrations

Whenever you make changes to your database models in `src/api/models.py`, you must update the database schema:

1. **Generate a migration script:**
   ```bash
   pipenv run migrate
   ```
2. **Apply the migration to the database:**
   ```bash
   pipenv run upgrade
   ```

*(If you are not using Pipenv, run `flask db migrate` and `flask db upgrade` respectively inside your virtual environment).*

---

## CLI Commands

You can run custom backend scripts using the Flask CLI. For example, to populate your database with test users:
```bash
pipenv run flask insert-test-users 5
```
This adds 5 mock users to the database. You can customize or add new CLI commands in `src/api/commands.py`.

---

## Production Build & Deployment

### Local Production Build
To test the production build locally:
1. Build the frontend assets:
   ```bash
   pnpm build
   ```
2. Run the Flask backend. It will serve the compiled static files directly from the `dist/` directory at the root URL (`/`).

### Deploying to Render
This boilerplate is pre-configured for deployment on Render via the `render.yaml` configuration.
1. Connect your repository to Render.
2. Render will run `./render_build.sh` to build your frontend and setup backend dependencies.
3. The server starts using the web server command specified in `Procfile`.
# Pantilla-FullStacks
# FullStacks-Template
