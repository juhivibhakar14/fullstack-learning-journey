# Task Manager API (01-task-manager-api)

Complete production-ready layered folder architecture for Task Manager API.

## Project Structure

```
TaskManagerApi/
├── src/
│   ├── server.js              # Initializes server and listens on PORT
│   ├── app.js                 # Express app setup, middleware, and route mounting
│   │
│   ├── config/
│   │   ├── env.js             # Environment variable loader
│   │   └── db.js              # Database connection handler
│   │
│   ├── routes/
│   │   ├── index.js           # Central route aggregator
│   │   ├── auth.routes.js     # Auth routes (/api/v1/auth)
│   │   ├── user.routes.js     # User profile routes (/api/v1/users)
│   │   ├── project.routes.js  # Project routes (/api/v1/projects)
│   │   └── task.routes.js     # Task routes (/api/v1/tasks)
│   │
│   ├── middleware/
│   │   ├── auth.js            # JWT verification middleware
│   │   ├── validate.js        # Request schema validation
│   │   ├── errorHandler.js    # Global error response handler
│   │   └── notFound.js        # 404 route handler
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── project.controller.js
│   │   └── task.controller.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── project.service.js
│   │   └── task.service.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── project.model.js
│   │   └── task.model.js
│   │
│   ├── validators/
│   │   ├── auth.schema.js
│   │   ├── project.schema.js
│   │   └── task.schema.js
│   │
│   └── utils/
│       ├── AppError.js        # Operational error class
│       ├── asyncHandler.js    # Express async route wrapper
│       └── jwt.js             # Token creation & verification
│
├── db/
│   ├── schema.sql             # SQL table definitions
│   └── migrations/
│
├── tests/
│   ├── auth.test.js
│   ├── task.test.js
│   └── ownership.test.js
│
├── .env                       # Local environment variables
├── .env.example               # Example environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   # or
   npm start
   ```

3. Health check:
   Access `http://localhost:5000/health` or `http://localhost:5000/api/v1/...`
