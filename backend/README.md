# InvoicePro Backend

A Spring Boot REST API backend for the InvoicePro invoicing application.

**Status**: ✅ Validated and Ready for Deployment

## Tech Stack

- **Java 17**
- **Spring Boot 3.1.10**
- **Spring Data JPA**
- **MySQL 8.0**
- **Maven**

## Key Features

- 📋 Complete CRUD operations for Clients, Invoices, Invoice Items, and Reminders
- 💰 Automatic invoice calculation (item amounts, subtotals, total with tax)
- 📊 Invoice status tracking (Draft, Sent, Paid, Overdue, Pending)
- 🔔 Reminder scheduling system with status management
- 🔐 CORS enabled for React frontend (localhost:3000)
- 🗄️ Auto-creating database tables with Hibernate DDL
- ✅ Comprehensive validation with Jakarta Bean Validation

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL Server

## Database Setup

Before running the application, create the MySQL database:

```sql
CREATE DATABASE invoice_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**Credentials:**
- Username: `root`
- Password: `root`
- Database: `invoice_db`

## Configuration

All configuration is in `src/main/resources/application.properties`:
- **Server Port**: 8080
- **API Base Path**: `/api`
- **Database**: `invoice_db`
- **CORS**: Enabled for `http://localhost:3000` (React frontend)

## Running the Application

### Using Maven

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The API will be available at: `http://localhost:8080/api`

## Project Structure

```
backend/
├── pom.xml                                   (Maven dependencies)
├── database-setup.sql                       (Database initialization script)
├── src/
│   ├── main/
│   │   ├── java/com/invoicepro/
│   │   │   ├── InvoiceProApplication.java   (Main Spring Boot class)
│   │   │   ├── config/
│   │   │   │   └── WebConfig.java           (CORS configuration)
│   │   │   ├── entity/                      (JPA Models)
│   │   │   │   ├── Client.java
│   │   │   │   ├── Invoice.java
│   │   │   │   ├── InvoiceItem.java
│   │   │   │   └── Reminder.java
│   │   │   ├── repository/                  (Data Access Layer)
│   │   │   │   ├── ClientRepository.java
│   │   │   │   ├── InvoiceRepository.java
│   │   │   │   ├── InvoiceItemRepository.java
│   │   │   │   └── ReminderRepository.java
│   │   │   ├── service/                     (Business Logic Layer)
│   │   │   │   ├── ClientService.java
│   │   │   │   ├── InvoiceService.java
│   │   │   │   ├── InvoiceItemService.java
│   │   │   │   └── ReminderService.java
│   │   │   └── controller/                  (REST API Layer)
│   │   │       ├── ClientController.java
│   │   │       ├── InvoiceController.java
│   │   │       ├── InvoiceItemController.java
│   │   │       └── ReminderController.java
│   │   └── resources/
│   │       └── application.properties       (Application configuration)
│   └── test/
│       └── java/com/invoicepro/
│           └── InvoiceProApplicationTests.java
└── README.md
```

## Validation Status ✅

All components have been validated and verified:
- ✅ **Entities**: JPA mappings with proper relationships and JSON serialization
- ✅ **Repositories**: Spring Data JPA with custom query methods
- ✅ **Services**: Business logic including invoice calculations and status tracking
- ✅ **Controllers**: RESTful API endpoints with proper HTTP status codes
- ✅ **Configuration**: MySQL connection, CORS, and validation settings
- ✅ **Dependencies**: All required Spring Boot starters included

For detailed validation report, see: `../VALIDATION_REPORT.md`

## Next Steps

1. ✅ Backend base setup is complete
2. ✅ Entity classes created (Invoice, Client, InvoiceItem, Reminder)
3. ✅ Repository layer implemented
4. ✅ Service layer with business logic implemented
5. ✅ REST controllers created (40+ endpoints)
6. ✅ Validation and CORS configured
7. 🔜 Frontend React app integration

## CORS Configuration

The backend is configured to accept requests from the React frontend at `http://localhost:3000`:

- **Allowed Origins**: `http://localhost:3000`
- **Allowed Methods**: GET, POST, PUT, DELETE, OPTIONS
- **Credentials**: Enabled
- **Max Age**: 3600 seconds

Update `WebConfig.java` if your frontend runs on a different port.

## Troubleshooting

### MySQL Connection Error
- Ensure MySQL is running
- Verify credentials in `application.properties`
- Check that `invoice_db` database exists

### Port Already in Use
Edit `application.properties` and change:
```properties
server.port=8081
```

## IDE Setup

### IntelliJ IDEA
1. Open the project root folder
2. Maven should auto-detect `pom.xml`
3. Run `InvoiceProApplication.java`

### VS Code
1. Install "Extension Pack for Java"
2. Open the `backend` folder
3. Run or Debug the main class

---

Ready for entity/repository/service/controller generation! 🚀
