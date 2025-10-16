<?php
// Setup all required tables for GSM Backend3
require_once 'config.php';

echo "Setting up database tables...\n\n";

// Create evacuation_centers table
$sql = "CREATE TABLE IF NOT EXISTS evacuation_centers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lat DECIMAL(10,8) NOT NULL,
  lng DECIMAL(11,8) NOT NULL,
  name VARCHAR(255) NOT NULL,
  capacity INT DEFAULT 100,
  status VARCHAR(50) DEFAULT 'Available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "✓ Table 'evacuation_centers' created or already exists.\n";
} else {
    echo "✗ Error creating evacuation_centers table: " . $conn->error . "\n";
}

// Create manual_hazards table
$sql = "CREATE TABLE IF NOT EXISTS manual_hazards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lat DECIMAL(10,8) NOT NULL,
  lng DECIMAL(11,8) NOT NULL,
  category VARCHAR(100) DEFAULT 'Flood',
  severity VARCHAR(50) DEFAULT 'Moderate',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "✓ Table 'manual_hazards' created or already exists.\n";
} else {
    echo "✗ Error creating manual_hazards table: " . $conn->error . "\n";
}

// Create residents table
$sql = "CREATE TABLE IF NOT EXISTS residents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  age INT,
  family_size INT,
  address VARCHAR(255),
  contact_number VARCHAR(50),
  last_distribution DATE,
  notes TEXT,
  status VARCHAR(50) DEFAULT 'Pending',
  zone VARCHAR(100),
  center VARCHAR(255),
  barangay VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "✓ Table 'residents' created or already exists.\n";
} else {
    echo "✗ Error creating residents table: " . $conn->error . "\n";
}

// Create hazard_maps table
$sql = "CREATE TABLE IF NOT EXISTS hazard_maps (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  file_path VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "✓ Table 'hazard_maps' created or already exists.\n";
} else {
    echo "✗ Error creating hazard_maps table: " . $conn->error . "\n";
}

// Create alerts table
$sql = "CREATE TABLE IF NOT EXISTS alerts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(50),
  status VARCHAR(50) DEFAULT 'Active',
  date_issued TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "✓ Table 'alerts' created or already exists.\n";
} else {
    echo "✗ Error creating alerts table: " . $conn->error . "\n";
}

// Create hotlines table
$sql = "CREATE TABLE IF NOT EXISTS hotlines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  number VARCHAR(50) NOT NULL,
  category VARCHAR(100),
  status VARCHAR(50) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
    echo "✓ Table 'hotlines' created or already exists.\n";
} else {
    echo "✗ Error creating hotlines table: " . $conn->error . "\n";
}

echo "\n✓ Database setup completed!\n";

closeConnection($conn);
?>
