# Review Moderation Platform – Frontend

A React-based web application for submitting, tracking, and moderating product reviews. The frontend integrates with a Spring Boot REST API to provide secure authentication and role-based access for users and moderators.

## Live Application

- **Frontend:** https://review-moderation-frontend.vercel.app/login
- **Backend API:** https://review-moderation-backend.onrender.com
- **Swagger API Documentation:** https://review-moderation-backend.onrender.com/swagger-ui/index.html

## Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Authenticated API requests using Bearer tokens.
- Protected application routes.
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

## Review Workflow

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
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vercel.json
```

## Local Setup

### Prerequisites

- Node.js
- npm
- Git
- A running backend API or access to the deployed backend.

### 1. Clone the repository

```powershell
git clone https://github.com/ArulVisakan/Review-Moderation_Frontend.git
cd Review-Moderation_Frontend
```

### 2. Install dependencies

```powershell
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root directory.

For the deployed backend:

```env
VITE_API_BASE_URL=https://review-moderation-backend.onrender.com
```

For local backend development:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Vite exposes environment variables to frontend code when they use the `VITE_` prefix.

**Important:** Do not commit `.env` files containing private configuration.

### 4. Start the development server

On Windows PowerShell:

```powershell
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Create a production build

```powershell
npm run build
```

The production build is generated inside the `dist/` directory.

## Backend Integration

The frontend communicates with the Spring Boot backend through REST API requests.

The API base URL is configured using:

```javascript
import.meta.env.VITE_API_BASE_URL
```

Authenticated requests include the JWT access token:

```http
Authorization: Bearer <access_token>
```

The frontend supports:

- User registration and login.
- Review creation and submission.
- Viewing personal reviews.
- Moderator review queue retrieval.
- Review approval and rejection.
- Displaying review statuses and decision reasons.

## Deployment

The frontend is deployed on **Vercel** and communicates with the backend hosted on **Render**.

Production environment variable configured in Vercel:

```env
VITE_API_BASE_URL=https://review-moderation-backend.onrender.com
```

The `vercel.json` configuration supports React Router client-side navigation by rewriting application routes to the frontend entry point.

## GitHub Repository

https://github.com/ArulVisakan/Review-Moderation_Frontend

## Author

**Arul Visakan**

GitHub: https://github.com/ArulVisakan

## License

This project was developed for educational and full-stack development purposes.
