# SkillSwap

SkillSwap is a MERN application for sharing skills. Members can create an account, post a skill they can teach or want to learn, and search the community board by topic and category.

## Project links

- **Live deployment:** [https://skillswap-9b2t.onrender.com](https://skillswap-9b2t.onrender.com)
- **GitHub repository:** [riyachawla25/SkillSwap](https://github.com/riyachawla25/SkillSwap)

## Features

- Responsive landing page with project overview and skill categories
- Account registration and login with bcrypt password hashing
- Signed, expiring authentication tokens and protected skill-post actions
- Create and delete skill offers or learning requests
- Search posts by title, category, and description; filter by post type and category
- MongoDB health endpoint with clear database availability reporting
- Render Blueprint configuration for a single-service deployment

## Stack

- MongoDB and Mongoose
- Express.js and Node.js
- React and Vite
- CSS

## Run locally

1. Install dependencies from the project root:

   ```bash
   npm ci
   npm --prefix backend ci
   ```

2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` to a MongoDB database you can access. Use a long random value for `TOKEN_SECRET`.

3. Start the API in one terminal:

   ```bash
   npm start
   ```

4. Start the React app in a second terminal:

   ```bash
   npm run dev
   ```

5. Open the local URL Vite prints, usually `http://localhost:5173`.

The Vite development server proxies `/api` requests to `http://localhost:5000`. MongoDB Atlas must allow connections from your development machine. The API health endpoint is `http://localhost:5000/api/health`.

## Deploy to Render

The root `render.yaml` describes one Render web service. In Render, create a new Blueprint deployment from the GitHub repository and provide `MONGODB_URI` when prompted. Render generates `TOKEN_SECRET` automatically. The service builds the React app and serves it from Express, so the app and API share one origin.

Before deployment, configure MongoDB Atlas network access for the deployment environment and confirm that the database user can read and write the project database. After Render reports the service as healthy, copy its public URL into the **Live deployment** link above and submit that URL with the GitHub repository link.

## API overview

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | API and MongoDB status |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Log in and receive a token |
| GET | `/api/skills` | Search and filter community posts |
| POST | `/api/skills` | Create a skill post (login required) |
| DELETE | `/api/skills/:id` | Delete your own post (login required) |

## Repository deliverables

Keep `.env` files out of GitHub. Commit genuine project milestones as the work progresses; do not create empty or backdated commits to inflate the history. Add the final GitHub and deployment URLs here once both have been created and verified.
