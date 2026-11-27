# Project:

### Application Purpose:
This project is a full-stack Employee Management app built with Node.js, Express, MongoDB, Mongoose, React(JavaScript), Vite, ESLint, React Router DOM, Axios, Bootstrap, Multer, and CORS. It allows users to register and log in,
then manage employee records through authenticated API requests.
The application includes user authentication, JWT-based authorization, input validation, employee ownership restrictions, security middleware,
rate limiting, and application local logs. 

Assignment 2 reuses the comp3123_assignment1 MongoDB database so the existing test users and employee records can be used to demonstrate search and verify employee ownership across accounts.

### Technologies Used:
- Node.js: JavaScript runtime
- Express.js: REST API framework
- MongoDB: NoSQL database
- Mongoose: MongoDB object modeling
- JSON Web Token (JWT): Authentication and authorization
- bcrypt: Password hashing
- express-validator: Request validation
- Helmet: HTTP security headers
- express-rate-limit: API rate limiting
- Pino and pino-http: application and HTTP request logging
- dotenv: Environment variable configuration
- postman: API testing
- Frontend: React (JavaScript), scaffolded with Vite, with ESLint for linting.

## Project Structure
```aiignore
101465946_comp3123_assignment1/
├── backend/
│   ├── controllers/
│   │   ├── employeeController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validateRequest.js
│   ├── models/
│   │   ├── employee.js
│   │   └── user.js
│   ├── routes/
│   │   ├── employees.js
│   │   └── users.js
│   ├── uploads/
│   ├── utils/
│   │   └── logger.js
│   ├── validators/
│   │   └── validationRules.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── components/
│   │   ├── EmployeeDetailsSection.jsx
│   │   ├── EmployeeNav.jsx
│   │   └── EmployeeTable.jsx
│   ├── pages/
│   │   ├── EmployeeDetails.jsx
│   │   ├── EmployeeForm.jsx
│   │   ├── Employees.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── assets/
│   │   ├── styles/
│   │   │   ├── app.css
│   │   │   ├── index.css
│   │   │   └── nav.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .dockerignore  
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── logs/
│   ├── app.log
│   ├── error.log
│   └── security.log
├── postman/
│   └── Assignment1.postman_collection.json
├── .gitignore
├── docker-compose.yml
└── README.md
```
## Installation
#### Install the following before running the application:
- Node.js and npm
- MongoDB
- 
- Git
- Postman (for API testing)

#### 1) Clone the Repository
Replace the placeholder with the URL of your GitHub repository

```aiignore
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```
#### 2) Install Dependencies
### Run with Docker Compose

From the project root, create the backend and frontend environment files
using the provided examples. Skip this step if you already have your `.env`
files configured.

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Set a private `JWT_SECRET` in `backend/.env`. For local Docker use,
`CORS_ORIGIN` is `http://localhost:5173` and the frontend API URL is
`http://localhost:3002`. Inside Compose, the backend connects to MongoDB
using the service name `mongo` and the database name `comp3123_assignment1`.

Start Docker Desktop. If Express or Vite is already running locally, stop
those servers to free their ports. From the directory containing
`docker-compose.yml`, run:

```sh
docker compose up --build
```

| Service | Purpose | Local address |
| --- | --- | --- |
| `frontend` | React employee management app | http://localhost:5173 |
| `backend` | Express API | http://localhost:3002/health |
| `mongo` | MongoDB database | Internal to the Compose network on port 27017 |
| `mongo-express` | MongoDB web viewer | http://localhost:8081 |

Open the backend health URL to verify that the database reports `Connected`,
then open the frontend to sign up or log in. A fresh MongoDB volume starts
empty, even if a database with the same name already exists on the host.

Docker volumes preserve MongoDB records and uploaded profile pictures
between container restarts. To stop the application while keeping those
volumes, run this from the project root:

```sh
docker compose down
```

### Run the backend locally

From the project root:

```powershell
cd backend
npm install
```

On first setup, copy `.env.example` to `.env` inside `backend/` and configure
the values listed in the Configuration section. Start MongoDB if using a
local installation, then run this from `backend/`:

```powershell
node server.js
```

Open `http://localhost:3002/health` to verify the database connection.
#### 3) Configure Environment Variables
Copy `backend/.env.example` to `backend/.env`. If you're using
PowerShell, you can run this from the `backend` directory:

```powershell
Copy-Item .env.example .env
```
Configure the environment variables:
```aiignore
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=10m
MONGODB_URI=MONGODB_URI=mongodb://localhost:27017/comp3123_assignment1
```
Use your own MongoDB connection string if you are using MongoDB Atlas.

#### 4) Start MongoDB
If using a local MongoDB installation, ensure the MongoDB service is running before starting the application.
The default local connection string is:
```aiignore
mongodb://localhost:27017/comp3123_assignment1
```
If using MongoDB Atlas, configure MONGODB_URI in .env with your Atlas connection string and ensure your
database user and network access are properly configured.

#### 5) Start the backend
Run the command:
```aiignore
node server.js
```
The server uses the port configured by SERVER_PORT, or port 3002 by default. 
Once started, the API will be available at:
```aiignore
http://localhost:3002
```

#### 6) Install and start the frontend

Leave the backend running. Open a second terminal in the project root
and run:

```sh
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env`. If you're using
PowerShell, you can run this from the `frontend` directory:

```powershell
Copy-Item .env.example .env
```

Check that the API URL in `frontend/.env` points to the running backend.
For local development, the backend runs at `http://localhost:3002`.

Start the Vite development server:

```sh
npm run dev
```

Open `http://localhost:5173` in your browser. From there, sign up for
an account or log in to open the employee list.

If Vite starts on a different port, update `CORS_ORIGIN` in the
backend's `.env` to match the frontend URL and restart the backend.

#### 7) Test the API
Open Postman and import the exported Postman collection included in the repository. 
Run the requests to test registration, login, employee CRUD operations,, input validation,
authentication, authorization, rate limiting, and the health-check endpoint.
For protected employee endpoints, first log-in and use the returned JWT in the authorization header.

## Configuration
The application uses environment variables to configure the server, database, authentication, and logging.
See above for help configuring .env variables.

## API
All endpoints are relative to: 
```aiignore
http://localhost:3002
```
#### User Endpoints

| Method | Endpoint              | Description                  |
|--------|-----------------------|------------------------------|
| POST   | `/api/v1/user/signup` | Register a new user          |
| POST   | `/api/v1/user/login`  | Log in and receive a JWT     |

Signup accepts the required user registration fields, including username, email, and password.
Login accepts the supported username or email identifier and password.

#### Employee Endpoints

| Method | Endpoint                        | Description                                                 |
|--------|---------------------------------|-------------------------------------------------------------|
| POST   | `/api/v1/emp/employees`         | Create a new employee (supports profile pic upload)         |
| GET    | `/api/v1/emp/employees`         | Retrieve all employees belonging to the logged-in user      |
| GET    | `/api/v1/emp/employees/{eid}`   | Retrieve one employee by ID belonging to the logged-in user |
| PUT    | `/api/v1/emp/employees/{eid}`   | Update an employee by ID (supports profile pic upload)      |
| DELETE | `/api/v1/emp/employees?eid=xxx` | Delete an employee by ID belonging to the logged-in user    |
| GET    | `/api/v1/emp/employees/search`  | Search the user's employees by department and/or position   |

Signup accepts the required user registration fields, including username, email, and password.

Login accepts the supported username or email identifier and password.

#### Health Check
| Method | Endpoint     | Description                               |
|--------|--------------|-------------------------------------------|
| GET    | `/health`    | Reports application database connectivity |

## Authentication

The application uses JWT-based authentication to protect employee endpoints.

### Signup
A user submits registration details through POST /api/v1/user/signup. The password is hashed before the user record is stored in MongoDB.

### Login
A registered user submits their username OR email, and password through POST /api/v1/user/login.
When the credentials are valid, the API returns a JWT that can be used to authenticate subsequent requests.
Invalid credentials are rejected.

### Frontend Session Management
After a successful login, the frontend stores the JWT in `localStorage`
and redirects the user to `/employees`. The session survives a page
refresh. An Axios request interceptor attaches the JWT to protected
API requests using the `Authorization: Bearer <token>` header.

If a signed-out user opens an employee page, the route guard redirects
them to `/login`. If a protected request returns `401` because the token
is invalid or expired, the frontend clears the stored token and redirects
to `/login`. Logging out also clears the token.

### Protected Employee Endpoints/Authorization
The application enforces per-user employee ownership.
Each employee record references its owning user through a user identifier stored in MongoDB. When an authenticated user requests an employee record, the application checks that the record belongs to that user.
The application applies ownership checks when retrieving, updating, and deleting employee records. Users cannot access or modify employee records belonging to other users.
When an employee cannot be found for the authenticated user, the API returns a not-found response rather than revealing another user's employee record. Employee searches apply the signed-in user's ID along with the department
and position filters, so results only include employees owned by that user.

## Security
Password Hashing
Passwords are hashed before being stored in MongoDB. Plaintext passwords are not stored in the users collection.

### CORS
The backend uses `CORS_ORIGIN` to specify which frontend origin can
call the API from a browser. For local development, the allowed origin
is `http://localhost:5173`. The CORS configuration allows the
`Authorization` header so Axios can send the JWT with protected requests.

### Profile Picture Uploads
Multer accepts profile picture uploads with JPEG, PNG, or WebP MIME
types and enforces a limit of 2 MiB per file. The backend generates a
UUID filename with the corresponding extension and saves the picture
in `uploads/profile-pictures/`. If the directory doesn't exist, it is created.
Uploaded files are excluded from Git.

### JWT Authentication
JWTs are used to authenticate requests to protected employee endpoints. Tokens are verified by authentication middleware before the request proceeds.
Protected requests must include the JWT in the HTTP Authorization header using the bearer token.
The authentication middleware verifies the token and attaches the decoded user information to the request. Requests with missing or invalid tokens are rejected.

### Token Local Storage
localStorage makes it easy to keep a user signed in and attach the JWT to Axios requests. The trade-off is that JavaScript running on the site can read the token, including malicious code injected through XSS. An HttpOnly cookie prevents JavaScript from reading the token directly. 

### Helmet
Helmet is enabled to set HTTP security headers that help protect the application against common web vulnerabilities.

### Rate Limiting
The application uses express-rate-limit to restrict the number of API requests accepted from an IP address within a configured time window.
The API limit is configured to allow 100 requests per 15-minute window. Requests exceeding the limit receive an HTTP 429 Too Many Requests response.

### Input Validation
The application uses express-validator to validate incoming request data. Invalid requests are rejected with appropriate validation responses before they reach the relevant controller logic.

### Environment Variables
Sensitive configuration, including the MongoDB connection string and JWT secret, is stored in environment variables rather than hardcoded in application files.
The .env file is excluded from version control.

## Logging
The application uses Pino and pino-http to record HTTP requests, application activity, errors, and security-related events.
Logs are stored locally in the logs/ directory. Logs were also excluded from version control.

### Log Files & Purpose
#### logs/app.log
- General application activity and HTTP request information

#### logs/error.log
- Application errors and unexpected failures

#### logs/security.log
- Authentication failures and security-related events

- The HTTP request logger records relevant request information, including the HTTP method, request path, response status, and request duration.
- Application logs record relevant successful operations and failures. Security logs record events such as missing or invalid JWTs and denied employee access.
- The log directory is created automatically when the logger is initialized.

## Health Check
The application provides a health-check endpoint to report whether the MongoDB connection is available.
#### URL:
```
GET /health
```
Successful response — HTTP 200 OK:
```

{
"status": "OK",
"database": "Connected"
}
```

If the MongoDB connection is unavailable, the endpoint returns HTTP 503 Service Unavailable with the following response:
```
{
"status": "Unavailable",
"database": "Disconnected"
}
```
This endpoint allows a client or monitoring tool to check the application's database connectivity without requiring authentication.