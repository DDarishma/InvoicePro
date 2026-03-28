-- InvoicePro Database Setup Script
-- Run this script in MySQL to set up the database

-- Create the database
CREATE DATABASE IF NOT EXISTS invoice_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Select the database
USE invoice_db;

-- The tables will be auto-created by Hibernate when the application starts
-- with spring.jpa.hibernate.ddl-auto=update

-- However, you can verify the schema after the first run by checking:
-- - clients table
-- - invoices table
-- - invoice_items table
-- - reminders table

-- Optional: Set up a test user account (optional)
-- You can use the MySQL default 'root' user or create a dedicated user:
-- CREATE USER 'invoicepro'@'localhost' IDENTIFIED BY 'password';
-- GRANT ALL PRIVILEGES ON invoice_db.* TO 'invoicepro'@'localhost';
-- FLUSH PRIVILEGES;
