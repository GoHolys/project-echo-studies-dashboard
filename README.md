# AISAP Echo Study Review Dashboard

A full-stack application for browsing and reviewing AISAP Echo studies. This project features a modern React frontend with TypeScript and a Node.js Express backend API, all containerized with Docker.

## 🎯 Features

- **Study Browsing**: View and search through AISAP Echo studies with pagination
- **Advanced Filtering**: Filter studies by LVEF (Left Ventricular Ejection Fraction) and other criteria
- **Study Details**: Access detailed information for each study
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Type-Safe**: Full TypeScript implementation across the stack
- **Containerized**: Easy deployment with Docker and Docker Compose

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Zod** - Schema validation
- **Shadcn UI** - Accessible UI components

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Pino** - Logging
- **Zod** - Request/response validation
- **Rate Limiting** - API rate limiting

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Reverse proxy (frontend)

## 📋 Prerequisites

- **Node.js** 18+ (for local development)
- **npm** or **yarn** (for local development)
- **Docker** & **Docker Compose** (for containerized deployment)
- **TypeScript 5.7+**

## 🚀 Getting Started

#### Setup

```bash
# Clone the repository
git clone <repository-url>
cd project-echo-studies-dashboard

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd client
npm install
```

#### Running the Application

```bash
# Terminal 1: Start the backend server (from server directory)
npm run dev
# Server runs on http://localhost:4000

# Terminal 2: Start the frontend dev server (from client directory)
npm run dev
# Frontend runs on http://localhost:5173
```
