-- Create and insert evacuation centers
-- Run this in phpMyAdmin SQL tab

-- Create table if it doesn't exist
CREATE TABLE IF NOT EXISTS evacuation_center (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lat DECIMAL(10,8) NOT NULL,
    lng DECIMAL(11,8) NOT NULL,
    capacity INT DEFAULT 100,
    status VARCHAR(255) DEFAULT 'Available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_location (lat, lng),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert data
INSERT INTO evacuation_center (lat, lng, capacity, status) VALUES
-- Caloocan City Centers
(14.65960000, 120.97710000, 500, 'Available'),   -- Caloocan City Hall
(14.65200000, 120.98200000, 300, 'Available'),   -- Bonifacio Elementary
(14.75800000, 121.05200000, 400, 'Available'),   -- Bagong Silang
(14.75200000, 121.04800000, 600, 'Available'),   -- UE Caloocan
(14.76800000, 121.06200000, 250, 'Available'),   -- Tala

-- Quezon City Centers  
(14.67600000, 121.04370000, 800, 'Available'),   -- QC City Hall
(14.71200000, 121.08900000, 350, 'Available'),   -- Commonwealth
(14.68200000, 121.11000000, 450, 'Available'),   -- Batasan Hills

-- Malabon City Centers
(14.66200000, 120.95700000, 500, 'Available'),   -- Malabon Sports
(14.65800000, 120.96200000, 300, 'Available'),   -- Malabon Central

-- Valenzuela City Centers
(14.69800000, 120.97200000, 1000, 'Available'),  -- Astrodome
(14.70200000, 120.96800000, 350, 'Available'),   -- Malinta

-- Marikina City Centers
(14.63300000, 121.10200000, 700, 'Available'),   -- Marikina Sports
(14.62800000, 121.09800000, 400, 'Available'),   -- Concepcion

-- Manila City Centers
(14.59950000, 120.98420000, 600, 'Available'),   -- Manila City Hall
(14.56800000, 120.99400000, 800, 'Available');   -- Rizal Memorial

-- Check inserted data
SELECT COUNT(*) as total FROM evacuation_center;
