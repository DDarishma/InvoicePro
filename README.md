# InvoicePro - Complete Setup Guide

A full-stack invoicing application built with Spring Boot backend and React frontend.

**Status**: ✅ Ready for Development

## 🏗️ Project Structure

```
InvoicePro/
├── backend/                    (Spring Boot REST API)
├── frontend/                   (React.js SPA)
├── VALIDATION_REPORT.md        (Backend validation results)
├── STARTUP_GUIDE.md           (Backend startup instructions)
└── README.md                   (This file)
```

## 📋 Requirements

### System Requirements
- **Node.js** 14+ (for frontend)
- **Java** 17+ (for backend)
- **Maven** 3.6+ (for backend)
- **MySQL** 5.7+ (for database)
- **npm** 6+ (usually comes with Node.js)

### Check Prerequisites

```bash
# Check all tools
node --version    # Should be v14+
npm --version     # Should be v6+
java -version     # Should be 17+
mvn --version     # Should be 3.6+
```

## 🚀 Quick Start (All Components)

### Step 1: Set Up Database

```bash
mysql -u root -p
```

Then run:
```sql
CREATE DATABASE invoice_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 2: Start the Backend

```bash
cd InvoicePro/backend
mvn clean install
mvn spring-boot:run
```

**Expected Output**:
```
Started InvoiceProApplication in X.XXX seconds
Tomcat started on port(s): 8080
```

**Server Available At**: `http://localhost:8080/api`

### Step 3: Start the Frontend

In a **new terminal**:

```bash
cd InvoicePro/frontend
npm install
npm start
```

**Expected Output**:
```
Compiled successfully!

You can now view invoicepro-frontend in the browser.

  Local:            http://localhost:3000
```

**App Available At**: `http://localhost:3000`

---

## 🔧 Detailed Setup Instructions

### Backend Setup

**Location**: `InvoicePro/backend/`

#### Prerequisites
- Java 17+
- Maven 3.6+
- MySQL Server

#### Configuration

`src/main/resources/application.properties`:
```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/invoice_db
spring.datasource.username=root
spring.datasource.password=root

# Server
server.port=8080

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
```

#### Commands

```bash
# Build
mvn clean install

# Run
mvn spring-boot:run

# Run tests
mvn test

# Build production JAR
mvn clean package
```

**API Endpoints**: `http://localhost:8080/api`

For backend details, see [backend/README.md](backend/README.md) or [VALIDATION_REPORT.md](VALIDATION_REPORT.md).

---

### Frontend Setup

**Location**: `InvoicePro/frontend/`

#### Prerequisites
- Node.js 14+
- npm 6+

#### Installation

```bash
cd frontend
npm install
```

#### Configuration

`.env` file:
```
REACT_APP_API_URL=http://localhost:8080/api
```

#### Commands

```bash
# Development server
npm start

# Production build
npm build

# Run tests
npm test

# Eject (removes Create React App abstraction - not reversible)
npm eject
```

**Development Server**: `http://localhost:3000`

---

## 🌐 API Overview

### Base URL
```
http://localhost:8080/api
```

### Main Endpoint Groups

| Resource | Methods | Purpose |
|----------|---------|---------|
| `/clients` | GET, POST, PUT, DELETE | Client management |
| `/invoices` | GET, POST, PUT, DELETE | Invoice operations |
| `/items` | GET, POST, PUT, DELETE | Invoice line items |
| `/reminders` | GET, POST, PUT, DELETE | Payment reminders |

### Example: Get All Invoices

```bash
curl http://localhost:8080/api/invoices \
  -H "Content-Type: application/json"
```

Response:
```json
[
  {
    "id": 1,
    "invoiceNumber": "INV-2026-001",
    "issueDate": "2026-03-27",
    "dueDate": "2026-04-27",
    "status": "Pending",
    "paid": false,
    ...
  }
]
```

For complete API documentation, see [backend/README.md](backend/README.md).

---

## 🎨 Frontend Pages

### Dashboard (`/`)
- Overview statistics
- Total invoices, pending, overdue counts
- Total revenue display

### Clients (`/clients`)
- List all clients
- Add new client
- Edit/delete clients

### Invoices (`/invoices`)
- List all invoices
- Create new invoice
- Add items to invoice
- Mark as paid
- Delete invoice

### Reminders (`/reminders`)
- View payment reminders
- Schedule reminders
- Mark reminders as sent

---

## 🔌 Frontend-Backend Integration

The frontend communicates with the backend using Axios.

### API Service File

`frontend/src/services/api.js` contains all API calls:

```javascript
import { invoiceAPI, clientAPI, reminderAPI, invoiceItemAPI } from './services/api';

// Get all invoices
invoiceAPI.getAll().then(response => {
  console.log(response.data);
});

// Create new client
clientAPI.create({
  clientName: 'Acme Corp',
  email: 'contact@acme.com',
  phone: '+1-555-0100',
  companyName: 'Acme Corporation',
  address: '123 Business Ave'
}).then(response => {
  console.log('Client created:', response.data);
});
```

---

## 📝 Development Workflow

### 1. Make a Feature

```bash
# Backend: Create a new service method
# File: backend/src/main/java/com/invoicepro/service/InvoiceService.java

# Frontend: Create a component and use the API
# File: frontend/src/pages/Invoices.js
import { invoiceAPI } from '../services/api';
```

### 2. Test the Backend

```bash
# Run backend tests
cd backend
mvn test
```

### 3. Test the Frontend

```bash
# Run frontend tests
cd frontend
npm test
```

### 4. Test End-to-End

- Start backend: `mvn spring-boot:run`
- Start frontend: `npm start`
- Open browser: `http://localhost:3000`
- Test the feature

---

## 🐛 Troubleshooting

### Backend Won't Start

```
Exception: Failed to configure a DataSource
```

**Solutions**:
1. Check MySQL is running
2. Verify database exists: `SHOW DATABASES;`
3. Check credentials in `application.properties`
4. Verify port 8080 is free

### Frontend Won't Start

```
npm ERR! Unexpected token
```

**Solutions**:
1. Clear npm cache: `npm cache clean --force`
2. Delete `node_modules/`: `rm -rf node_modules`
3. Reinstall: `npm install`
4. Verify Node.js version: `node --version`

### API Calls Failing

```
Error: Network Error: CORS issue
```

**Solutions**:
1. Verify backend is running on port 8080
2. Check CORS configuration in `backend/src/main/java/com/invoicepro/config/WebConfig.java`
3. Verify frontend `.env` has correct API URL

### Port Already in Use

```bash
# Port 8080 (Backend)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Port 3000 (Frontend)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 📚 Documentation

- [Backend README](backend/README.md) - Backend setup and API details
- [Backend Validation Report](VALIDATION_REPORT.md) - Architecture and validation results
- [Frontend README](frontend/README.md) - Frontend setup and component structure

---

## 🎯 Architecture Overview

### Backend (Spring Boot)

```
Request → Controller → Service → Repository → Database
   ↓
Response
```

**Layers**:
- **Controller**: REST API endpoints
- **Service**: Business logic (calculations, validations)
- **Repository**: Data access with Spring Data JPA
- **Entity**: JPA models with relationships

### Frontend (React)

```
User Interaction → Component → API Service → Backend
   ↓
State Update → Re-render Component
```

**Structure**:
- **Components**: Reusable UI pieces
- **Pages**: Full-page views
- **Services**: API client with Axios
- **App.js**: Main component with routing

---

## 🚢 Deployment

### Backend (Production)

```bash
cd backend
mvn clean package

# JAR file will be in target/invoicepro-backend-1.0.0.jar
java -jar target/invoicepro-backend-1.0.0.jar
```

### Frontend (Production)

```bash
cd frontend
npm run build

# Build files will be in build/
# Deploy contents of build/ to any static hosting
```

---

## 📞 Next Steps

1. ✅ Backend configured and validated
2. ✅ Frontend setup complete
3. 🔜 Create page components for Clients, Invoices, etc.
4. 🔜 Implement form validation
5. 🔜 Add loading and error states
6. 🔜 Add data tables with sorting/filtering
7. 🔜 Implement modals for create/edit
8. 🔜 Deploy to production

---

## 💡 Tips

### Development
- Use browser DevTools (F12) to inspect React components and network requests
- Use Redux DevTools for state management debugging (if you add Redux later)
- Use Postman to test backend APIs independently

### Performance
- Use React.memo() to prevent unnecessary re-renders
- Use useCallback() for event handlers
- Lazy load components with React.lazy()
- Implement pagination for large datasets

### Security
- Validate inputs on both frontend and backend
- Use HTTPS in production
- Add authentication (JWT tokens)
- Sanitize user inputs to prevent XSS

---

## 🎓 Learning Resources

### Backend
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA Guide](https://spring.io/projects/spring-data-jpa)
- [MySQL Documentation](https://dev.mysql.com/doc/)

### Frontend
- [React Documentation](https://react.dev)
- [React Router Guide](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com/)

---

## 📄 License

This project is part of the InvoicePro application.

---

## ✅ Checklist Before Going Live

- [ ] Backend compiled without errors
- [ ] Frontend installed dependencies successfully
- [ ] Database created and accessible
- [ ] Backend starts cleanly
- [ ] Frontend starts cleanly
- [ ] API calls work from frontend
- [ ] All pages load without errors
- [ ] Responsive design tested on mobile
- [ ] Forms validate correctly
- [ ] Error handling in place

---

**Ready to develop!** 🚀

Start backend and frontend in separate terminals, and open `http://localhost:3000` in your browser!

