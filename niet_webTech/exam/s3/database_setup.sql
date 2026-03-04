-- SQL Database Setup for Login System
-- Create Database
CREATE DATABASE IF NOT EXISTS login_system;
USE login_system;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert sample user for testing
-- Password: test123456
-- INSERT INTO users (email, password) VALUES ('test@example.com', '$2y$10$...');
