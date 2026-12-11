# CareerTrack – Job Application Management Platform

**Track Applications. Manage Documents. Monitor Progress. Build Your Career.**

CareerTrack is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to help students, fresh graduates, and job seekers organize and manage their job search activities.

The platform provides a centralized workspace to manage job applications, track recruitment stages, monitor upcoming assessments and interviews, manage career-related documents, and visualize job search progress through an insights dashboard and interactive calendar.

CareerTrack simplifies the job search process by bringing application records, important dates, career documents, and application statistics together in one platform.

---

# 1. Project Objectives

The primary objective of CareerTrack is to provide an organized and user-friendly solution for managing multiple job applications.

The application aims to:

- Maintain all job application information in one place.
- Track the progress of applications through different recruitment stages.
- Record company names, job roles, locations, and application dates.
- Monitor upcoming assessments, interviews, and other career activities.
- Provide an overview of job search progress through dashboard statistics.
- Manage career-related documents.
- Provide secure user authentication and protected application resources.
- Reduce the difficulty of manually tracking multiple job applications.

# 2. Core Features and Functionalities

## 2.1 User Authentication and Account Management

CareerTrack provides user authentication to ensure that users can access their accounts securely.

Features:
- User registration.
- User login.
- JWT-based authentication.
- Password and credential validation.
- Duplicate account prevention.
- Protected backend API routes.
- Authentication middleware for restricted resources.

Workflow:

1. A new user registers with the required account details.
2. The backend validates the submitted information.
3. The system checks whether the account already exists.
4. A new user account is created in MongoDB when validation succeeds.
5. During login, the backend verifies the submitted credentials.
6. A JWT token is generated after successful authentication.
7. Protected routes use authentication middleware to verify the user's identity.

## 2.2 Job Application Management

The Job Application Management module allows users to maintain and organize their job application records.

### Add Application

Users can create a new job application by providing:

| Field | Description |
|---|---|
| Company | Name of the organization |
| Job Role | Position applied for |
| Location | Job location or work mode |
| Application Date | Date when the application was submitted |
| Next Action Date | Upcoming assessment or interview date |
| Status | Current recruitment stage |
| Notes | Additional information about the application |

Supported application statuses:

- Applied
- Assessment
- Interview
- Selected
- Rejected

### View Applications

Users can view their saved applications in the dashboard.

Each application displays:
- Company name.
- Job role.
- Location.
- Application date.
- Current application status.
- Available actions.

### Edit Applications

Users can update existing application information, including:
- Company details.
- Job role.
- Location.
- Application date.
- Next action date.
- Application status.
- Notes.

### Delete Applications

Users can remove application records that are no longer required.

### Application Status Management

Users can track recruitment progress by updating the application status.

The supported recruitment workflow is:

Applied → Assessment → Interview → Selected / Rejected

This helps users understand the current stage of each opportunity.

## 2.3 Application Dashboard

The CareerTrack dashboard provides an overview of job search activities.

The dashboard displays important application statistics, allowing users to understand their recruitment progress without manually checking individual records.

### Dashboard Statistics

The dashboard includes:

| Metric | Description |
|---|---|
| Total Applications | Total number of saved job applications |
| Applied | Applications currently in the applied stage |
| Assessment | Applications with assessment activity |
| Interview | Applications with interview activity |
| Selected | Applications resulting in selection |
| Rejected | Applications marked as rejected |

Example dashboard data:

| Status | Count |
|---|---:|
| Total Applications | 5 |
| Applied | 0 |
| Assessment | 2 |
| Interview | 2 |
| Selected | 0 |
| Rejected | 1 |

The dashboard statistics provide a quick summary of the user's job application progress.

## 2.4 Career Insights

The Career Insights module provides a visual overview of application activities and important career events.

It helps users monitor recruitment progress and stay informed about upcoming assessments and interviews.

Features:
- Application activity overview.
- Assessment tracking.
- Interview tracking.
- Selection tracking.
- Rejection tracking.
- Upcoming career activities.
- Monthly application calendar.

Career Insights helps users organize their job search and identify important upcoming activities.

## 2.5 Interactive Application Calendar

CareerTrack includes a calendar interface to organize and monitor application-related dates.

The calendar displays application activities based on their scheduled dates.

Features:
- Monthly calendar view.
- Previous and next month navigation.
- Today navigation.
- Application-related event display.
- Assessment date tracking.
- Interview date tracking.
- Visual identification of scheduled activities.

### Example Calendar – December 2026

The calendar can display application events such as:

| Date | Company | Activity |
|---|---|---|
| December 5 | IBM | Assessment Scheduled |
| December 10 | TCS | Interview Scheduled |
| December 11 | Google | Interview Scheduled |

Calendar navigation allows users to move between months and review important recruitment activities.

The calendar helps users avoid missing important assessments, interviews, and other scheduled events.

## 2.6 Career Document Management

CareerTrack provides a document management module for handling career-related files.

Features:
- Upload career-related documents.
- Retrieve previously uploaded documents.
- Manage uploaded document records.
- Access career documents through the application.

This functionality helps users maintain important career resources in one centralized location.

Examples of career-related documents include:
- Resume.
- Cover letter.
- Academic certificates.
- Internship certificates.
- Other supporting documents.

## 2.7 Backend Validation and Error Handling

The backend implements validation and error handling to improve application reliability.

Features:
- Request validation.
- Authentication validation.
- Duplicate account checking.
- Database error handling.
- Invalid request handling.
- Centralized error middleware.

These mechanisms help prevent invalid data from being stored and provide meaningful responses when requests fail.

# 3. Technology Stack

## Frontend Technologies

| Technology | Purpose |
|---|---|
| React.js | Building reusable UI components and application interfaces |
| Vite | Frontend development server and build tooling |
| JavaScript | Application logic and interactivity |
| CSS | Styling and responsive user interface |

## Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and REST API development |
| MongoDB | NoSQL database for application data |
| Mongoose | MongoDB object modeling and schema management |
| JWT | User authentication and protected API access |

## Development and Testing Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Application development |
| Code0 VS Code Extension | AI-assisted code understanding, development, debugging and review |
| Git | Version control |
| GitHub | Source code hosting and project submission |
| Postman / Thunder Client | Backend API testing |
| MongoDB Atlas | Cloud database hosting |

# 4. Application Architecture

CareerTrack follows a client-server architecture with separate frontend and backend applications.

The frontend and backend communicate through HTTP-based REST APIs.

## 4.1 High-Level Architecture

```text
                    USER
                      |
                      v
          +------------------------+
          |     REACT FRONTEND     |
          |                        |
          |  Dashboard             |
          |  Authentication       |
          |  Application Manager  |
          |  Career Insights       |
          |  Calendar              |
          |  Document Management  |
          +------------------------+
                      |
                      | HTTP / REST API
                      v
          +------------------------+
          |     EXPRESS SERVER     |
          |                        |
          |  API Routes            |
          |  Authentication       |
          |  Middleware            |
          |  Request Validation    |
          +------------------------+
                      |
                      v
          +------------------------+
          |      CONTROLLERS       |
          |                        |
          |  Business Logic        |
          |  Request Processing    |
          |  Response Handling     |
          +------------------------+
                      |
                      v
          +------------------------+
          |    MONGOOSE MODELS     |
          |                        |
          |  Schema Definitions    |
          |  Database Operations   |
          +------------------------+
                      |
                      v
          +------------------------+
          |       MONGODB          |
          |                        |
          |  User Data             |
          |  Application Data      |
          |  Document Data         |
          +------------------------+
```

## 4.2 Frontend Architecture

The frontend is developed using React.js and Vite.

It is responsible for:
- Rendering the application interface.
- Handling user interactions.
- Managing frontend application state.
- Displaying application statistics.
- Rendering application records.
- Managing calendar navigation and events.
- Submitting forms.
- Communicating with backend APIs.
- Displaying loading states and error messages.

The frontend communicates with the backend using API requests.

## 4.3 Backend Architecture

The backend uses Node.js and Express.js.

It is responsible for:
- Handling HTTP requests.
- Defining REST API endpoints.
- Processing authentication requests.
- Validating incoming data.
- Executing business logic.
- Communicating with MongoDB.
- Managing application records.
- Processing document-related requests.
- Returning appropriate API responses.
- Handling application errors.

## 4.4 Backend Request Flow

```text
Client Request
      |
      v
Express Server (server.js)
      |
      v
API Routes
      |
      v
Authentication Middleware
      |
      v
Request Validation
      |
      v
Controller
      |
      v
Mongoose Model
      |
      v
MongoDB Database
      |
      v
Controller Response
      |
      v
Express Response
      |
      v
React Frontend
```

## 4.5 Authentication Architecture

```text
User Login
    |
    v
Frontend Login Form
    |
    v
Authentication API
    |
    v
Backend Credential Validation
    |
    v
MongoDB User Verification
    |
    v
JWT Generation
    |
    v
Authentication Response
    |
    v
Frontend Stores Authentication State
    |
    v
Protected API Request
    |
    v
JWT Authentication Middleware
    |
    v
Authorized Resource Access
```

## 4.6 Database Architecture

MongoDB is used as the primary database.

Mongoose provides schema definitions and database operations.

The application maintains data associated with user accounts, job applications, and career documents.

Conceptual data entities:

**User**
- User identifier.
- Name.
- Email.
- Password hash.
- Account information.

**Job Application**
- Application identifier.
- Company name.
- Job role.
- Location.
- Application date.
- Next action date.
- Application status.
- Notes.
- Associated user identifier.

**Career Documents**
- Document identifier.
- Document name.
- Document type.
- Stored file information.
- Associated user identifier.

These are conceptual descriptions of the application's data. The actual fields and relationships should match the implemented Mongoose schemas.

# 5. Project Directory Structure

```text
CareerTrack/
│
├── frontend/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── ...
│   │
│   ├── public/
│   ├── package.json
│   ├── index.html
│   └── ...
│
├── backend/
│   │
│   ├── controllers/
│   │   ├── Authentication Controllers
│   │   ├── Job Application Controllers
│   │   └── Document Controllers
│   │
│   ├── middleware/
│   │   ├── Authentication Middleware
│   │   └── Error Handling Middleware
│   │
│   ├── models/
│   │   ├── User Model
│   │   ├── Job Application Model
│   │   └── Document Model
│   │
│   ├── routes/
│   │   ├── Authentication Routes
│   │   ├── Job Application Routes
│   │   └── Document Routes
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

*Note: The directory descriptions above explain the logical modules. Keep the actual filenames and folders in the repository consistent with your implementation.*

# 6. Installation and Setup

## Prerequisites

Install the following before running CareerTrack:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Git
- Visual Studio Code

## Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CareerTrack
```

## Step 2: Backend Installation

Navigate to the backend directory:

```bash
cd backend
npm install
```

## Step 3: Environment Configuration

Create a `.env` file inside the backend directory.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your actual MongoDB connection string and a secure JWT secret.

Never upload the `.env` file to GitHub.

## Step 4: Start the Backend

```bash
node server.js
```

The backend should:
- Load the environment configuration.
- Establish a MongoDB connection.
- Start the Express server.
- Listen for incoming API requests.

## Step 5: Frontend Installation

Open another terminal from the project root:

```bash
cd frontend
npm install
```

## Step 6: Start the Frontend

```bash
npm run dev
```

Open the local development URL displayed by Vite, usually:

```text
http://localhost:5173
```

The frontend should now communicate with the backend server.

# 7. Application Workflows

## User Workflow

```text
Register
   |
   v
Login
   |
   v
Access Dashboard
   |
   v
Manage Job Applications
   |
   v
Update Application Status
   |
   v
Monitor Career Insights
   |
   v
Check Calendar Events
   |
   v
Manage Career Documents
```

## Job Application Workflow

```text
Add New Application
        |
        v
Enter Company Details
        |
        v
Enter Job Role and Location
        |
        v
Set Application Date
        |
        v
Set Next Action Date
        |
        v
Select Application Status
        |
        v
Save Application
        |
        v
Store Data in MongoDB
        |
        v
Display Application in Dashboard
```

# 8. Testing and Debugging

Testing is an important part of ensuring that CareerTrack operates correctly.

The following areas should be tested before deployment.

## Authentication Testing

- Register a new account.
- Register using an existing email address.
- Log in with valid credentials.
- Attempt login with invalid credentials.
- Verify protected API access.
- Verify unauthorized request handling.

## Job Application Testing

- Add a new application.
- View saved applications.
- Edit an existing application.
- Delete an application.
- Update application status.
- Verify application details after refreshing.

## Dashboard Testing

- Verify total application count.
- Verify Applied count.
- Verify Assessment count.
- Verify Interview count.
- Verify Selected count.
- Verify Rejected count.
- Check that dashboard statistics reflect application changes.

## Calendar Testing

- Navigate to the previous month.
- Navigate to the next month.
- Return to the current date.
- Verify scheduled assessment events.
- Verify interview events.
- Check that event dates match application records.

## Document Management Testing

- Upload a career-related document.
- Retrieve an uploaded document.
- Verify document information.
- Test invalid or unsupported file submissions where applicable.

## Backend Testing

- Test API responses.
- Verify database connectivity.
- Test invalid request payloads.
- Test missing required fields.
- Test authentication middleware.
- Test error handling.
- Verify MongoDB data persistence.

# 9. Screenshots and Application Demonstration

Screenshots of the implemented application should be added to the repository to demonstrate the user interface and functionality.

Suggested screenshots:

### 1. Authentication Interface

Add screenshots of the registration and login pages.

### 2. Main Dashboard

Show the dashboard with the application summary and available functionality.

### 3. Job Application Management

Show the Add Application form and application records.

### 4. Career Insights

Show application statistics and recruitment progress.

### 5. Application Calendar

Show the monthly calendar with scheduled assessments and interviews.

### 6. Document Management

Show the document upload and retrieval interface.

Suggested repository layout:

```text
CareerTrack/
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── applications.png
│   ├── career-insights.png
│   ├── calendar.png
│   └── documents.png
│
└── README.md
```

# 10. AI-Assisted Development – Code0

Code0 VS Code Extension was used as an AI-assisted development tool during the development process.

The purpose of using Code0 is to improve code understanding, support development activities, identify potential issues, and assist with debugging and code quality improvements.

The following table provides a format for documenting actual Code0 usage.

| No. | Development Activity | How Code0 Helped | Independent Verification |
|---|---|---|---|
| 1 | Codebase Understanding | Assisted in understanding project structure and code responsibilities. | Reviewed the frontend and backend source files. |
| 2 | Backend API Review | Assisted in reviewing API implementation and identifying potential issues. | Tested API requests and database operations. |
| 3 | Frontend Validation | Helped identify potential form validation improvements. | Tested valid and invalid form submissions. |
| 4 | Debugging | Assisted in investigating application errors. | Reproduced errors and verified the fixes. |
| 5 | Code Quality Review | Suggested possible improvements to code readability and maintainability. | Reviewed changes and checked application functionality. |

**Important:** These activities are documentation examples. Retain only the activities actually performed using Code0. Include genuine screenshots of the prompts, suggestions, and verification process.

# 11. Security Considerations

CareerTrack incorporates security-related practices such as:

- JWT-based authentication.
- Protected API endpoints.
- Server-side input validation.
- Duplicate account prevention.
- Environment-based configuration.
- Separation of application logic and database models.
- Centralized error handling.

Sensitive credentials must be stored in environment variables and excluded from public source code repositories.

# 12. Known Limitations

Any remaining issues discovered during testing should be documented here.

Potential areas to review include:

- Email notification support.
- Automated reminders for upcoming interviews.
- Advanced analytics and reporting.
- File size and file type restrictions.
- Production deployment configuration.

Only list actual limitations of the submitted version.

# 13. Future Enhancements

Potential future improvements include:

- AI-powered job recommendation functionality.
- Automated interview reminders.
- Email notifications for upcoming career activities.
- Advanced job application analytics.
- Resume management and version tracking.
- Exportable application reports.
- Enhanced calendar integration.
- Improved dashboard visualizations.

# 14. GitHub Repository

The project source code is maintained in a public GitHub repository.

**Repository:** YOUR_GITHUB_REPOSITORY_URL

The repository contains the frontend, backend, project documentation, and relevant application screenshots.

# 15. Author

Developed as a full-stack MERN application as part of a Software Developer Intern technical assessment.

**Project:** CareerTrack – Job Application Management Platform

**Technologies:** MongoDB, Express.js, React.js, Node.js

---

**CareerTrack**

*Organize your job search. Track your progress. Build your career.*