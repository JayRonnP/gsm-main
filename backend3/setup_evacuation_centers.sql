-- Create evacuation centers table with coordinates
CREATE TABLE IF NOT EXISTS evacuation_centers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    barangay VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    capacity INT DEFAULT 100,
    status ENUM('Available', 'At Capacity', 'Closed', 'Under Maintenance') DEFAULT 'Available',
    contact_number VARCHAR(50),
    facilities TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_location (latitude, longitude),
    INDEX idx_status (status),
    INDEX idx_city (city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert mock data with real evacuation centers in Metro Manila (Caloocan area)
INSERT INTO evacuation_centers (name, address, barangay, city, latitude, longitude, capacity, status, contact_number, facilities) VALUES
-- Caloocan City Evacuation Centers
('Caloocan City Hall Evacuation Center', 'Caloocan City Hall, 10th Avenue', 'Barangay 1', 'Caloocan City', 14.6596, 120.9771, 500, 'Available', '(02) 8288-8181', 'Medical station, Food distribution, Restrooms, Sleeping area'),
('Andres Bonifacio Elementary School', 'Andres Bonifacio St., Caloocan', 'Barangay 85', 'Caloocan City', 14.6520, 120.9820, 300, 'Available', '(02) 8362-1234', 'Classrooms, Cafeteria, Water supply, First aid'),
('Bagong Silang Covered Court', 'Bagong Silang, Caloocan', 'Barangay 176', 'Caloocan City', 14.7580, 121.0520, 400, 'Available', '(02) 8961-5678', 'Covered court, Restrooms, Kitchen, Medical tent'),
('University of the East Caloocan', 'UE Caloocan Campus', 'Barangay 177', 'Caloocan City', 14.7520, 121.0480, 600, 'Available', '(02) 8735-9191', 'Gymnasium, Classrooms, Clinic, Cafeteria'),
('Tala Leprosarium Evacuation Site', 'Tala, Caloocan City', 'Barangay 188', 'Caloocan City', 14.7680, 121.0620, 250, 'Available', '(02) 8939-2345', 'Open field, Tents, Medical facility, Water supply'),

-- Quezon City Evacuation Centers (nearby)
('Quezon City Hall Evacuation Center', 'Quezon City Hall Complex', 'Barangay Bagong Lipunan', 'Quezon City', 14.6760, 121.0437, 800, 'Available', '(02) 8988-4242', 'Multi-purpose hall, Medical center, Food court, Sleeping quarters'),
('Commonwealth Elementary School', 'Commonwealth Avenue, QC', 'Barangay Commonwealth', 'Quezon City', 14.7120, 121.0890, 350, 'Available', '(02) 8951-2345', 'Classrooms, Gymnasium, Canteen, Clinic'),
('Batasan Hills National High School', 'IBP Road, Batasan Hills', 'Barangay Batasan Hills', 'Quezon City', 14.6820, 121.1100, 450, 'Available', '(02) 8931-4567', 'Multi-purpose hall, Classrooms, Water station'),

-- Malabon City Evacuation Centers (nearby)
('Malabon City Sports Complex', 'F. Sevilla Blvd, Malabon', 'Barangay Concepcion', 'Malabon City', 14.6620, 120.9570, 500, 'Available', '(02) 8281-1234', 'Sports complex, Covered courts, Restrooms, Medical area'),
('Malabon Central School', 'M.H. Del Pilar St., Malabon', 'Barangay San Agustin', 'Malabon City', 14.6580, 120.9620, 300, 'Available', '(02) 8281-5678', 'School buildings, Playground, Canteen'),

-- Valenzuela City Evacuation Centers (nearby)
('Valenzuela City Astrodome', 'MacArthur Highway, Valenzuela', 'Barangay Marulas', 'Valenzuela City', 14.6980, 120.9720, 1000, 'Available', '(02) 8292-1234', 'Large dome facility, Medical center, Food stations, Sleeping areas'),
('Malinta Elementary School', 'Malinta, Valenzuela City', 'Barangay Malinta', 'Valenzuela City', 14.7020, 120.9680, 350, 'Available', '(02) 8292-5678', 'Classrooms, Covered court, Water supply'),

-- Marikina City Evacuation Centers (East of Caloocan)
('Marikina Sports Center', 'Sumulong Highway, Marikina', 'Barangay Sta. Elena', 'Marikina City', 14.6330, 121.1020, 700, 'Available', '(02) 8646-1234', 'Sports complex, Gymnasium, Medical facility, Food court'),
('Concepcion Integrated School', 'J.P. Rizal St., Marikina', 'Barangay Concepcion Uno', 'Marikina City', 14.6280, 121.0980, 400, 'Available', '(02) 8646-5678', 'School buildings, Covered court, Clinic'),

-- Manila City Evacuation Centers (South)
('Manila City Hall Evacuation Center', 'Manila City Hall, Arroceros', 'Barangay 659', 'Manila City', 14.5995, 120.9842, 600, 'Available', '(02) 8527-1234', 'Multi-purpose hall, Medical station, Food area'),
('Rizal Memorial Sports Complex', 'Pablo Ocampo Sr. Ave, Manila', 'Barangay 725', 'Manila City', 14.5680, 120.9940, 800, 'Available', '(02) 8523-5678', 'Stadium, Covered areas, Medical center, Restrooms');

-- Display inserted data
SELECT 
    id,
    name,
    city,
    barangay,
    latitude,
    longitude,
    capacity,
    status
FROM evacuation_centers
ORDER BY city, name;
