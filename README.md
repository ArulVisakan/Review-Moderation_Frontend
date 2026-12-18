# Review Moderation Platform – Frontend

A responsive web application for submitting, tracking, and moderating product reviews. Built using React and Vite, with secure integration to a Spring Boot REST API.

## Live Application

- **Frontend:** https://review-moderation-frontend.vercel.app/login
- **Backend API:** https://review-moderation-backend.onrender.com
- **API Documentation:** https://review-moderation-backend.onrender.com/swagger-ui/index.html

## Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Secure token storage and authenticated API requests.
- Protected routes.
- Role-based dashboard navigation.
- Logout functionality.

### USER Dashboard
- Create product reviews.
- Submit reviews for moderation.
- View personal reviews.
- Track review statuses.
- View moderator decision reasons.

### MODERATOR Dashboard
- View pending reviews.
- Access the moderation queue.
- Approve submitted reviews.
- Reject submitted reviews with a reason.
- Refresh the moderation queue.

### Review Workflow

```text
       USER LOGIN
            |
            v
      Create Review
            |
            v
   Submit for Moderation
            |
            v
     PENDING STATUS
            |
            v
    MODERATOR DASHBOARD
            |
       /         \
      v           v
   APPROVE      REJECT
      |           |
      v           v
  APPROVED     REJECTED
      \           /
       \         /
        v       v
       USER TRACKS STATUS
```

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| React Router DOM | Client-side routing |
| CSS3 | Styling |
| Fetch API | Backend communication |
| JWT | Authentication |
| Vercel | Frontend deployment |

## Project Structure

```text
Review-Moderation_Frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── UserDashboard.jsx
│   │   └── ModeratorDashboard.jsx
│   ├── routes/
│   │   └── ProtectedRoute.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── authService.js
│   ├── App.jsx
│   ├── App
