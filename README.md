# JobTrack – Job Application Tracker

A full-stack MERN application that helps users manage and track their job applications in one place.

## Features

- Add new job applications.
- View all saved applications.
- Update application status.
- Delete job applications with confirmation.
- Track application status: Applied, Interview, Rejected and Offer.
- Dashboard showing application counts.
- Frontend form validation.
- Loading indicators and error messages.
- Backend request validation.
- MongoDB database integration.
- Invalid ID and API error handling.

## Technology Stack

**Frontend:** React.js, Vite, CSS, Axios  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, Mongoose  
**AI Development Tool:** CodeZero AI IDE

## Project Architecture

```text
JobTrack-Assessment/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── ApplicationList.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── JobApplication.js
│   ├── routes/
│   │   └── applications.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas database
- VS Code

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd JobTrack-Assessment
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/jobtrack
```

Start the backend:

```bash
npm start
```

Backend runs on:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Get all applications |
| POST | /api/applications | Add application |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |

## Testing and Verification

The following tests were performed:

1. Successfully added a job application.
2. Checked frontend form validation.
3. Checked error handling when the backend was unavailable.
4. Verified that an error message appeared when the backend was stopped.
5. Restarted the backend and verified successful application creation.
6. Checked delete confirmation and application status updates.

The frontend production build was also verified successfully using:

```bash
npm run build

## Project Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add Application
![Add Application](screenshots/add-application.png)

### Error Handling
![Error Handling](screenshots/error-handling.png)
```

## AI-Assisted Development Using CodeZero

CodeZero AI IDE was used during development to understand, improve and debug the project.

### Development Activities

1. **Frontend Form Validation:** Used CodeZero to improve input validation and prevent invalid form submissions.

2. **Loading and Error Handling:** Improved frontend feedback when API requests are loading or fail.

3. **Delete Confirmation:** Added confirmation before deleting job applications.

4. **MongoDB Connection Handling:** Improved backend handling of database connection failures.

5. **Backend Validation and API Errors:** Improved request validation and handling of invalid MongoDB IDs.

### Independent Verification

The application was manually tested by adding applications, checking error messages, testing backend availability and verifying that the application worked after restarting the backend.

## Limitations

- User authentication is not implemented.
- The application currently does not support multiple user accounts.
- The backend requires a working MongoDB connection.

## Conclusion

JobTrack provides a simple way to manage job applications using the MERN stack. It demonstrates frontend and backend integration, database operations, validation, error handling and AI-assisted development.