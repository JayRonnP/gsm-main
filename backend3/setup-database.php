<?php
// Database Setup Script for GSM Backend3
// This script creates the database, tables, and default admin user

$host = 'localhost';
$port = 3307; // Custom MySQL port
$user = 'root';
$password = '';
$database = 'gsm_db_merged';

// Connect to MySQL server (without database) on port 3307
$conn = new mysqli($host, $user, $password, '', $port);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

echo "Connected to MySQL server successfully.\n";

// Create database if not exists
$sql = "CREATE DATABASE IF NOT EXISTS $database";
if ($conn->query($sql) === TRUE) {
    echo "Database '$database' created or already exists.\n";
} else {
    die("Error creating database: " . $conn->error);
}

// Select the database
$conn->select_db($database);

// Create users table
$sql = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "Users table created or already exists.\n";
} else {
    die("Error creating users table: " . $conn->error);
}

// Check if admin user exists
$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$adminEmail = 'admin@gsm.gov.ph';
$stmt->bind_param('s', $adminEmail);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    // Create default admin user
    $adminPassword = 'admin123';
    $hashedPassword = password_hash($adminPassword, PASSWORD_DEFAULT);
    
    $stmt = $conn->prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)");
    $role = 'admin';
    $stmt->bind_param('sss', $adminEmail, $hashedPassword, $role);
    
    if ($stmt->execute()) {
        echo "\n✓ Default admin user created successfully!\n";
        echo "  Email: admin@gsm.gov.ph\n";
        echo "  Password: admin123\n";
        echo "  Role: admin\n";
    } else {
        echo "Error creating admin user: " . $stmt->error . "\n";
    }
} else {
    echo "\nAdmin user already exists.\n";
}

$stmt->close();
$conn->close();

echo "\nDatabase setup completed!\n";
?>
