# InvoicePro Backend - Startup Guide

## Quick Start (5 minutes)

### 1️⃣ Prerequisites Check
```bash
# Check Java version (should be 17+)
java -version

# Check Maven is installed
mvn -version
```

If Maven is missing, download from: https://maven.apache.org/download.cgi

---

### 2️⃣ Set Up MySQL Database

**Option A: Using MySQL Workbench or MySQL CLI**
```bash
mysql -u root -p
# Enter password: root

# Then run:
CREATE DATABASE invoice_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**Option B: Using provided script**
```bash
mysql -u root -p < backend/database-setup.sql
```

---

### 3️⃣ Build the Backend
```bash
cd InvoicePro/backend
mvn clean install
```

**Expected output**: 
```
[INFO] BUILD SUCCESS
[INFO] Total time: XX.XXX s
```

---

### 4️⃣ Run the Application
```bash
mvn spring-boot:run
```

**Expected output**:
```
Started InvoiceProApplication in 5.123 seconds
Tomcat started on port(s): 8080
```

---

### 5️⃣ Test the API
```bash
# Test basic connectivity
curl http://localhost:8080/api/clients

# Expected response: [] (empty array)
```

---

## 📋 Database Configuration

**Location**: `backend/src/main/resources/application.properties`

```properties
# Current Settings:
spring.datasource.url=jdbc:mysql://localhost:3306/invoice_db
spring.datasource.username=root
spring.datasource.password=root
```

**To change credentials**:
1. Edit `application.properties`
2. Update username and password
3. Restart the application

---

## 🔌 API Base URL

```
http://localhost:8080/api
```

### Available Endpoints

| Resource | GET | POST | PUT | DELETE |
|----------|-----|------|-----|--------|
| `/clients` | ✅ | ✅ | ✅ | ✅ |
| `/invoices` | ✅ | ✅ | ✅ | ✅ |
| `/items` | ✅ | ✅ | ✅ | ✅ |
| `/reminders` | ✅ | ✅ | ✅ | ✅ |

---

## 📝 Sample API Requests

### Create a Client
```bash
curl -X POST http://localhost:8080/api/clients \
  -H "Content-Type: application/json" \
  -d '{
    "clientName": "Acme Corp",
    "email": "contact@acme.com",
    "phone": "+1-555-0100",
    "companyName": "Acme Corporation",
    "address": "123 Business Ave, Commerce City"
  }'
```

### Create an Invoice
```bash
curl -X POST http://localhost:8080/api/invoices \
  -H "Content-Type: application/json" \
  -d '{
    "invoiceNumber": "INV-2026-001",
    "issueDate": "2026-03-27",
    "dueDate": "2026-04-27",
    "taxPercent": 10,
    "client": { "id": 1 },
    "notes": "Payment due upon receipt"
  }'
```

### Add Item to Invoice
```bash
curl -X POST http://localhost:8080/api/invoices/1/items \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Web Development Services",
    "quantity": 40,
    "unitPrice": 150
  }'
```

---

## 🐛 Troubleshooting

### MySQL Connection Error
```
Exception: Unable to connect to database
```
**Solution**:
1. Ensure MySQL server is running
2. Check credentials in `application.properties`
3. Verify database exists: `SHOW DATABASES;`

### Port 8080 Already in Use
```
Exception: Port 8080 is already in use
```
**Solution**:
- Edit `application.properties` and change: `server.port=8081`

### Maven Not Found
```
mvn: command not found
```
**Solution**:
1. Install Maven: https://maven.apache.org/install.html
2. Add Maven to system PATH
3. Verify: `mvn -version`

### Build Fails with Compilation Errors
```
[ERROR] COMPILATION ERROR
```
**Solution**:
1. Ensure Java 17+: `java -version`
2. Clear Maven cache: `mvn clean`
3. Rebuild: `mvn clean install`

---

## 🔍 Verify Database Tables

After the first run, check that tables were created:

```sql
mysql -u root -p invoice_db

-- List all tables
SHOW TABLES;

-- Expected tables:
-- - clients
-- - invoices
-- - invoice_items
-- - reminders
```

---

## 📊 Application Structure

```
InvoicePro/
├── backend/                          (Java/Spring Boot Server)
│   ├── pom.xml                      (Maven config)
│   ├── src/main/java/com/invoicepro/
│   │   ├── entity/                  (JPA Models)
│   │   ├── repository/              (Data Access)
│   │   ├── service/                 (Business Logic)
│   │   └── controller/              (REST APIs)
│   └── src/main/resources/
│       └── application.properties   (Configuration)
└── frontend/                         (React - Not started yet)
```

---

## ✅ Health Check

Once running, verify with:

```bash
# All clients (should be empty initially)
curl http://localhost:8080/api/clients

# All invoices
curl http://localhost:8080/api/invoices

# All reminders
curl http://localhost:8080/api/reminders
```

---

## Next Steps

1. ✅ Backend setup complete
2. 🔜 Create React frontend
3. 🔜 Connect frontend to backend API
4. 🔜 Implement additional features

---

## Support

**Issues or Questions?**
- Check `VALIDATION_REPORT.md` for detailed architecture info
- Review backend `README.md` for more details
- Consult Spring Boot documentation: https://spring.io/projects/spring-boot

