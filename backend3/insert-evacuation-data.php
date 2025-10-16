<?php
// Insert evacuation centers data into the database
require_once 'config.php';

echo "Inserting evacuation centers data...\n\n";

// Evacuation centers data
$centers = [
    // Caloocan City Centers
    [14.65960000, 120.97710000, 'Caloocan City Hall', 500, 'Available'],
    [14.65200000, 120.98200000, 'Bonifacio Elementary School', 300, 'Available'],
    [14.75800000, 121.05200000, 'Bagong Silang Community Center', 400, 'Available'],
    [14.75200000, 121.04800000, 'UE Caloocan', 600, 'Available'],
    [14.76800000, 121.06200000, 'Tala Evacuation Center', 250, 'Available'],
    
    // Quezon City Centers
    [14.67600000, 121.04370000, 'Quezon City Hall', 800, 'Available'],
    [14.71200000, 121.08900000, 'Commonwealth Evacuation Center', 350, 'Available'],
    [14.68200000, 121.11000000, 'Batasan Hills Center', 450, 'Available'],
    
    // Malabon City Centers
    [14.66200000, 120.95700000, 'Malabon Sports Complex', 500, 'Available'],
    [14.65800000, 120.96200000, 'Malabon Central School', 300, 'Available'],
    
    // Valenzuela City Centers
    [14.69800000, 120.97200000, 'Valenzuela Astrodome', 1000, 'Available'],
    [14.70200000, 120.96800000, 'Malinta Evacuation Center', 350, 'Available'],
    
    // Marikina City Centers
    [14.63300000, 121.10200000, 'Marikina Sports Center', 700, 'Available'],
    [14.62800000, 121.09800000, 'Concepcion Evacuation Center', 400, 'Available'],
    
    // Manila City Centers
    [14.59950000, 120.98420000, 'Manila City Hall', 600, 'Available'],
    [14.56800000, 120.99400000, 'Rizal Memorial Sports Complex', 800, 'Available'],
];

$sql = "INSERT INTO evacuation_centers (lat, lng, name, capacity, status) VALUES (?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);

$inserted = 0;
foreach ($centers as $center) {
    $stmt->bind_param('ddsss', $center[0], $center[1], $center[2], $center[3], $center[4]);
    if ($stmt->execute()) {
        $inserted++;
        echo "✓ Inserted: {$center[2]}\n";
    } else {
        echo "✗ Error inserting {$center[2]}: " . $stmt->error . "\n";
    }
}

echo "\n✓ Successfully inserted {$inserted} evacuation centers!\n";

// Show count
$result = $conn->query("SELECT COUNT(*) as total FROM evacuation_centers");
$row = $result->fetch_assoc();
echo "Total evacuation centers in database: {$row['total']}\n";

$stmt->close();
closeConnection($conn);
?>
