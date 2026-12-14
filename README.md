# JobTracker

JobTracker is a MERN job-application tracker that keeps applications in one
place and organizes them through Wishlist, Applied, Interview, Offer, and
Rejected.

## Features

- Create, view, edit, and delete job applications.
- Track company, role, location, job link, applied date, follow-up date, and
  notes.
- View application counts by status and recent activity on the dashboard.
- Search applications by company or role, filter by status, and sort results.
- See inline form validation and loading, error, and empty states.
- Use a responsive interface on desktop and mobile.

## Tech Stack

- **Client:** React, Vite, React Router, Axios, plain CSS
- **Server:** Node.js, Express, Mongoose, MongoDB, dotenv, cors
- **Testing:** Jest and Supertest with a separate MongoDB test database

## Folder Structure

```text
.
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/useApplications.js
│   │   ├── pages/
│   │   │   ├── ApplicationsPage.jsx
│   │   │   └── Dashboard.jsx
│   │   └── services/api.js
│   ├── .env.example
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── tests/applications.test.js
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Requirements

- Node.js 18 or newer and npm
- MongoDB Atlas or a local MongoDB instance

## Setup and Install

From the repository root, install both applications:

```powershell
npm install --prefix server
npm install --prefix client
```

Create the server environment file:

```powershell
Copy-Item server\.env.example server\.env
```

Set `MONGO_URI` to your MongoDB connection string. Set `TEST_MONGO_URI` to a
separate test database URI; tests do not fall back to `MONGO_URI`.

Optionally create the client environment file:

```powershell
Copy-Item client\.env.example client\.env
```

The client API URL defaults to `http://localhost:5000/api`; set `VITE_API_URL`
to override it.

## Run the Apps

Start the server from the repository root:

```powershell
npm run server:dev
```

For a production server process, use `npm run server:start`.

Start the client in another terminal:

```powershell
npm run client:dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). Create a
production client bundle with `npm run client:build`.

## Run Tests

Make sure `TEST_MONGO_URI` points to a running test database that is separate
from the application database, then run:

```powershell
npm test
```

The suite covers create validation, malformed and missing IDs, status updates,
deletion, and status statistics.


## How to Use the App

1. Open the dashboard to see application counts by status and recent activity.
2. Go to **Applications** and add a record. Fill in the company and role; inline
   validation points out required or invalid fields before saving.
3. Use the search box to find a company or role, or choose a status to filter
   the list.
4. Select **Edit** on a row to update its details. Select **Delete** and confirm
   to remove an application.

## Known Limitations

- There is no authentication or per-user data isolation; all connected clients
  access the same application records.
- Applications are not paginated, so very large lists may load slowly.
- Follow-up dates are tracked but do not trigger reminders or notifications.
- The test suite requires a reachable MongoDB test database.
- The project does not include deployment infrastructure or production hosting
  configuration.
- Production dependency audits report two critical MongoDB-driver advisories
  through Mongoose 8 and moderate/high React Router advisories in v6. The
  available fixes require Mongoose 9 and React Router 7; the current major
  versions are retained for compatibility.
