# Inkline Blog Platform

A complete full-stack blog platform built with React, Vite, React Router, Axios, Tailwind CSS, Express, MongoDB Atlas, Mongoose, JWT authentication, bcryptjs, and role-based admin tools.

## Features

- User registration, login, profile, logout, and protected routes
- JWT auth stored in an HTTP-only cookie
- Create, edit, delete, search, paginate, and view blog posts
- SEO-friendly post slugs
- Image uploads with `multer`, plus optional external image URLs
- Authenticated comments with owner/admin deletion
- Admin dashboard with users, posts, comments, recent posts, and popular posts
- Responsive Tailwind UI with loading states, form validation, toasts, and dark mode

## Project Structure

```txt
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  uploads/
  utils/
  server.js
frontend/
  src/
    components/
    context/
    layouts/
    pages/
    services/
    App.jsx
```

## Install Dependencies

Open two terminals from this folder.

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd frontend
npm install
```

## Create MongoDB Atlas Database

1. Go to MongoDB Atlas and create a free cluster.
2. Create a database user with a strong password.
3. Add your IP address in Network Access.
4. Copy the connection string.
5. Use `blog_platform` as the database name in the connection string.

## Environment Variables

Backend:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://your_user:your_password@your_cluster.mongodb.net/blog_platform?retryWrites=true&w=majority
JWT_SECRET=use-a-long-random-secret-at-least-32-characters
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

Frontend:

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Run the App

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

## Create an Admin User

Register normally in the UI. Then in MongoDB Atlas, open the `users` collection and update that user's `role` from `user` to `admin`.

Example MongoDB shell command:

```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

Log out and log back in to refresh the role.

## API Routes

Authentication:

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
POST /api/auth/logout
```

Posts:

```txt
GET    /api/posts?page=1&limit=6&search=react&sort=newest
GET    /api/posts/:id-or-slug
POST   /api/posts
PUT    /api/posts/:id
DELETE /api/posts/:id
```

Comments:

```txt
GET    /api/comments/:postId
POST   /api/comments
DELETE /api/comments/:id
```

Admin:

```txt
GET    /api/admin/stats
GET    /api/admin/users
GET    /api/admin/posts
DELETE /api/admin/post/:id
DELETE /api/admin/comment/:id
```

## Testing APIs

Health check:

```bash
curl http://localhost:5000/api/health
```

Register and store cookies:

```bash
curl -i -c cookies.txt -H "Content-Type: application/json" \
  -d '{"name":"Admin User","email":"admin@example.com","password":"secret123"}' \
  http://localhost:5000/api/auth/register
```

Create a post:

```bash
curl -b cookies.txt -F "title=My First Post" \
  -F "content=This is a detailed blog post with more than twenty characters." \
  http://localhost:5000/api/posts
```

List posts:

```bash
curl "http://localhost:5000/api/posts?page=1&limit=6&sort=newest"
```

Add a comment:

```bash
curl -b cookies.txt -H "Content-Type: application/json" \
  -d '{"postId":"PASTE_POST_ID","content":"Great article!"}' \
  http://localhost:5000/api/comments
```

## Notes

- Uploaded images are stored in `backend/uploads` and served from `/uploads`.
- In production, use HTTPS so the HTTP-only auth cookie can run with secure cookie settings.
- The backend accepts bearer tokens too, but the frontend uses the safer cookie flow by default.
