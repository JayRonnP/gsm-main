<?php
// Setup Evacuation Centers Database
require_once __DIR__ . '/config.php';

header('Content-Type: application/json');

try {
    // Read SQL file
    $sqlFile = __DIR__ . '/setup_evacuation_centers.sql';
    
    if (!file_exists($sqlFile)) {
        throw new Exception('SQL file not found');
    }
    
    $sql = file_get_contents($sqlFile);
    
    // Split SQL statements
    $statements = array_filter(
        array_map('trim', explode(';', $sql)),
        function($stmt) {
            return !empty($stmt) && 
                   !preg_match('/^--/', $stmt) && 
                   !preg_match('/^SELECT/', $stmt);
        }
    );
    
    $results = [];
    
    // Execute each statement
    foreach ($statements as $statement) {
        if (!empty($statement)) {
            if ($conn->query($statement)) {
                $results[] = [
                    'success' => true,
                    'message' => 'Statement executed successfully',
                    'affected_rows' => $conn->affected_rows
                ];
            } else {
                $results[] = [
                    'success' => false,
                    'message' => 'Error: ' . $conn->error,
                    'statement' => substr($statement, 0, 100) . '...'
                ];
            }
        }
    }
    
    // Get count of evacuation centers
    $countResult = $conn->query("SELECT COUNT(*) as total FROM evacuation_centers");
    $count = $countResult->fetch_assoc()['total'];
    
    // Get sample data
    $sampleResult = $conn->query("SELECT id, name, city, latitude, longitude, capacity, status FROM evacuation_centers LIMIT 5");
    $samples = [];
    while ($row = $sampleResult->fetch_assoc()) {
        $samples[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'message' => 'Evacuation centers database setup completed',
        'total_centers' => $count,
        'execution_results' => $results,
        'sample_data' => $samples
    ], JSON_PRETTY_PRINT);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ], JSON_PRETTY_PRINT);
}

$conn->close();
?>
