# DocuAlert — Smart Document Expiry Reminder (MERN)

DocuAlert is a full-stack document organizer that helps users save important document details and monitor expiry dates. It is built with MongoDB, Express.js, React and Node.js.

## Features
- Add, view, edit and delete documents.
- Store document name, category, number, issue date, expiry date and notes.
- Dashboard summary for total, expired, due-soon and valid documents.
- Search by document name, category or document number.
- Filter documents by expiry status.
- Form validation in the browser and schema validation in MongoDB.
- Centralized API error handling and responsive layout.

## Project structure
```text
 document-expiry-reminder-mern/
 ├── client/
 │   ├── src/App.jsx          # React UI and CRUD interactions
 │   ├── src/main.jsx         # React entry point
 │   └── src/style.css        # Responsive styling
 ├── server/
 │   ├── src/models/Document.js
 │   ├── src/routes/documentRoutes.js
 │   ├── src/middleware/errorHandler.js
 │   ├── src/index.js
 │   └── tests/dateValidation.test.js
 ├── package.json
 └── README.md
```

## Requirements
- Node.js 18 or later and npm
- MongoDB local installation or a MongoDB Atlas connection string

## Setup and run
1. Extract the project ZIP and open the folder in VS Code.
2. In a terminal, install the root development dependency:
   ```bash
   npm install
   ```
3. Install server and client dependencies:
   ```bash
   npm run install:all
   ```
4. Create `server/.env` by copying `server/.env.example`. Update `MONGODB_URI` with your MongoDB connection string if needed.
5. Make sure MongoDB is running.
6. Start both applications from the project root:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5173`. The API runs on `http://localhost:5000`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/documents` | List documents; supports `search`, `category`, and `status` query parameters |
| GET | `/api/documents/summary` | Dashboard counts |
| POST | `/api/documents` | Create a document |
| PUT | `/api/documents/:id` | Update a document |
| DELETE | `/api/documents/:id` | Delete a document |

## Validation and error handling
- Required fields: document name, category, issue date and expiry date.
- Document name must contain 2–100 characters.
- Expiry date cannot be earlier than issue date.
- Notes are limited to 500 characters.
- API validation errors return HTTP 400; missing records return HTTP 404; unexpected errors return HTTP 500.

## Tests
Run the included date-range unit tests:
```bash
npm test --prefix server
```
These tests cover a valid date range, same-day dates and an invalid reversed date range. Run the application and manually test create, update, delete, search and filters against your MongoDB instance before submission.

## Code0 VS Code Extension Usage

I used the Code0 VS Code extension to analyze and understand my DocuAlert MERN application. It helped me review the existing code, understand the application architecture, identify validation issues and examine the backend APIs and MongoDB integration.

### Activities Performed Using Code0

1. **Project Architecture:** Asked Code0 to explain the frontend, backend, database connection and overall project structure.
2. **Form Validation:** Used Code0 to review document form validation, required fields and issue-date/expiry-date validation.
3. **API Review:** Asked Code0 to explain the GET, POST, PUT and DELETE API endpoints.
4. **MongoDB Integration:** Used Code0 to understand the Mongoose Document model, schema fields and database operations.
5. **Testing and Debugging:** Used Code0 to review existing tests, identify missing test cases and suggest manual testing steps.

### How Code0 Helped Me

- Helped me understand the existing project structure.
- Explained how React communicates with the Express backend.
- Helped me understand MongoDB data storage.
- Identified possible validation and testing improvements.
- Improved my understanding of full-stack application development.

### Independent Verification

I reviewed the suggestions provided by Code0 and examined the corresponding source files. I also used the running application to understand its functionality.

**Note:** The activities listed above were analysis and code-review activities. Code0 did not modify project files during these activities.

## GitHub submission
Create a new **public** GitHub repository, then run these commands from this project folder after testing:
```bash
git init
git add .
git commit -m "Build DocuAlert MERN document expiry reminder"
git branch -M main
git remote add origin https://github.com/Vasundara3305/document-tracker.git
git push -u origin main
```
Replace the remote URL with your own repository URL. Do not commit `server/.env` or any passwords/connection secrets.


## Limitations and future improvements
This starter project does not include user accounts, file uploads, email/SMS delivery or scheduled background notifications. “Due in 30 days” is calculated when the dashboard is loaded; it is not a push notification. These can be added as future enhancements.

## AI Development Reflection
Using Code0 helped me understand the structure and functionality of my DocuAlert MERN application. It helped me analyze React components, Express API routes, MongoDB integration, form validation and testing. I learned how the frontend communicates with the backend and how data is stored in MongoDB. I also understood the importance of input validation, error handling and testing. I reviewed the suggestions provided by Code0 and identified areas for future improvement.


