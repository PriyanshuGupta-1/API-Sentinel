# API Sentinel

A simple API monitoring web application built using the MERN stack.

The project allows users to register,login,create API monitors and check their health. It also shows basic analytics like uptime,response time and total health checks for every monitor.

## Features

- User Registration & Login
- JWT Authentication
- Add Monitor
- Edit Monitor
- Delete Monitor
- Dashboard Summary
- Monitor Analytics
- Background Health Checks

## Tech Stack

**Frontend**
- React
- React Router
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- node-cron

## Folder Structure

```
backend/
frontend/
README.md
```

## How to Run

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the backend folder.

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## What I Learned

While building this project I learned:

- JWT Authentication
- REST API Development
- MongoDB with Mongoose
- React Routing
- CRUD Operations
- Background jobs using node-cron
- Git & GitHub workflow

## Future Improvements

- Email notifications
- Better dashboard UI
- Charts for analytics
- Incident history

---

Made by **Priyanshu Gupta**