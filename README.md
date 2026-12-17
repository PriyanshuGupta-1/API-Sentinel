# API Sentinel

**Live Demo:** https://api-sentinel-static.onrender.com  
**Backend API:** https://api-sentinel-79z4.onrender.com

> **Note:** Hosted on Render with MongoDB Atlas. Free-tier instances may take a few seconds on the first request due to cold starts.

An API monitoring web application built using the MERN stack. Users can register, log in, create and manage API monitors, track health checks, and view uptime, response time, and total check analytics.

## Features

* User Registration & Login (with direct dashboard access after registration)

* JWT Authentication

* Add, Edit, and Delete API Monitors

* Dashboard Summary (total, healthy, and down monitors, average response time, and overall uptime)

* Monitor Analytics (uptime percentage, total/healthy/failed checks, average response time, and last checked timestamp)

* Automated Background Health Checks

## Tech Stack

**Frontend**

* React

* React Router

* Axios

* Vite

**Backend**

* Node.js

* Express.js

* MongoDB & Mongoose

* JWT

* node-cron

**Deployment & Database**

* Render

* MongoDB Atlas

## Folder Structure

```
backend/
frontend/
README.md

```

## How to Run Locally

### Backend

```
cd backend
npm install
npm run dev

```

### Frontend

```
cd frontend
npm install
npm run dev

```

## Environment Variables

Create a `.env` file inside the `backend` folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

```

For production builds, configure `VITE_API_URL` in your frontend environment with your backend URL (`https://api-sentinel-79z4.onrender.com`).

## What I Learned

While building this project, I worked with:

* JWT Authentication

* REST API Development

* MongoDB with Mongoose & MongoDB Atlas

* React Routing & UI State Management

* CRUD Operations

* Scheduled Background Jobs using `node-cron`

* Cloud Deployment on Render & Git/GitHub Workflow

## Future Improvements

* Email or webhook downtime alerts

* Interactive charts for response time and incident history

* Incident logs with status codes and error details

Made by **Priyanshu Gupta**