# Internal Job Tracker - Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn

## Setup Instructions

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3. Start MongoDB
Make sure MongoDB is running on your system. If you don't have it installed:

**Option 1: Using Docker (Recommended)**
```bash
# Windows (PowerShell)
.\setup-mongodb.ps1

# Windows (Command Prompt)
setup-mongodb.bat

# Linux/Mac
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option 2: Install MongoDB directly**
- Download from: https://www.mongodb.com/try/download/community
- Follow the installation guide for your operating system

### 4. Start the Backend Server
```bash
cd backend
npm start
```
The server will start on http://localhost:3001

### 5. Start the Frontend Application
```bash
cd frontend
npm start
```
The React app will start on http://localhost:3000

## Features Implemented

✅ **Fixed Issues:**
- Renamed all `.rns` and `.rn` files to proper `.js` and `.jsx` extensions
- Fixed the broken job status display bug (`job.jstat` → `job.status`)
- Added missing `updateJobStatus` API function
- Added proper error handling in backend endpoints

✅ **Job Status Tracking:**
- Applied → Reviewed → Arrived → Rejected workflow
- Real-time status updates
- Status history tracking with timestamps

✅ **Enhanced UI:**
- Modern, responsive design
- Color-coded status badges
- Add new jobs functionality
- Status history display for each job
- Improved button styling and layout

✅ **Backend Improvements:**
- Sample data initialization
- Error handling for all endpoints
- New job creation endpoint
- Proper MongoDB integration

## API Endpoints

- `GET /jobs` - Fetch all jobs
- `POST /jobs` - Create a new job
- `POST /jobs/:id/status` - Update job status

## Project Structure
```
FSD_Assignment_Project/
├── backend/
│   ├── server.js          # Express server with MongoDB
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── App.jsx           # Main React component
│   ├── JobList.jsx       # Job list and management
│   ├── api.js            # API functions
│   ├── src/index.js      # React entry point
│   ├── public/index.html # HTML template
│   └── package.json      # Frontend dependencies
└── README.txt            # Original requirements
```

## AI Tools Used
- **Cursor AI**: Assisted with code analysis, debugging, and implementation
- **GitHub Copilot**: Helped with code suggestions and best practices
- **ChatGPT**: Provided guidance on React patterns and MongoDB integration 