# Portfolio application

Full-stack React, Express, and MongoDB portfolio with JWT authentication and role-based CRUD.

## Run locally

1. Install Node.js and MongoDB, then create a MongoDB database (local or hosted).
2. From the repository root, run `npm install`.
3. Copy `.env.example` to `.env`. Set `MONGODB_URI`, a private random `JWT_SECRET` of at least 32 characters (generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`), and unique `ADMIN_EMAIL` / `ADMIN_PASSWORD` values. The configured administrator is created in MongoDB on server startup; its password is stored as a salted scrypt hash. Keep `.env` private.
4. From `client`, install frontend dependencies with `npm install`.
5. From the repository root, run `npm run dev` to start the frontend and API together. Vite serves the frontend on port 5173 and proxies `/api` and `/auth` to the Express API on port 3000. You can also run `npm run dev` from `client`.
6. Create ordinary accounts through **Sign up**. Sign in with the configured administrator credentials to manage portfolio records and contact submissions.

For production, build the frontend from `client` with `npm run build`, set the environment variables in the hosting platform, and configure the frontend origin with `CLIENT_ORIGIN`.

## Roles

- Visitors can view education and project records and submit the contact form.
- Signed-up users have the `user` role and can view the portfolio.
- The environment-configured administrator has the `admin` role and can create, edit, and delete education, project, and contact records.
- The user-registration endpoint always assigns the `user` role. Role values submitted by a browser cannot grant administrator access.

## API routes

| Method | Route | Access |
| --- | --- | --- |
| POST | `/auth/signin` | Public |
| GET / POST | `/auth/signout` | Public |
| POST | `/api/users` | Public signup |
| GET | `/api/users` | Administrator |
| GET | `/api/projects`, `/api/educations` | Public |
| POST / PUT / DELETE | `/api/projects`, `/api/educations` | Administrator |
| POST | `/api/contacts` | Public contact submission |
| GET / PUT / DELETE | `/api/contacts` | Administrator |

Protected API requests use `Authorization: Bearer <token>`. Sign-in tokens expire after eight hours.

## End-to-end tests

Install dependencies from the repository root with `npm install`, then start the app in one terminal with `npm run dev`. The app uses the configured MongoDB database and starts Vite on port 5173 with the API on port 3000.

Before testing, set `MONGODB_URI` to a disposable E2E database so test accounts do not affect your normal data. In PowerShell, set it for the app process before starting the dev server:

```powershell
$env:MONGODB_URI = '<disposable test database URI>'
npm run dev
```

In another terminal, launch the Cypress runner with `npm run cy:open`, or run the authentication spec headlessly with `npm run cy:run`. Cypress uses `http://localhost:5173` by default; set `CYPRESS_BASE_URL` if Vite uses a different port.
