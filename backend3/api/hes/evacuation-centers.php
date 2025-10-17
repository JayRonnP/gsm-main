<?php
// Evacuation Centers API with Routing
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../../config.php';

// Helper function to calculate distance between two coordinates (Haversine formula)
function calculateDistance($lat1, $lon1, $lat2, $lon2) {
    $earthRadius = 6371; // Earth's radius in kilometers
    
    $dLat = deg2rad($lat2 - $lat1);
    $dLon = deg2rad($lon2 - $lon1);
    
    $a = sin($dLat/2) * sin($dLat/2) +
         cos(deg2rad($lat1)) * cos(deg2rad($lat2)) *
         sin($dLon/2) * sin($dLon/2);
    
    $c = 2 * atan2(sqrt($a), sqrt(1-$a));
    $distance = $earthRadius * $c;
    
    return $distance; // Returns distance in kilometers
}

// Response helper
function sendResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data, JSON_PRETTY_PRINT);
    exit();
}

try {
    $method = $_SERVER['REQUEST_METHOD'];
    $path = $_SERVER['REQUEST_URI'];
    
    // Parse request
    $input = json_decode(file_get_contents('php://input'), true);
    
    switch ($method) {
        case 'GET':
            // Get all evacuation centers or find nearest
            if (isset($_GET['lat']) && isset($_GET['lng'])) {
                // Find nearest evacuation center
                $userLat = floatval($_GET['lat']);
                $userLng = floatval($_GET['lng']);
                $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 5;
                
                // Fetch all evacuation centers
                $query = "SELECT * FROM evacuation_centers WHERE status = 'Available'";
                $result = $conn->query($query);
                
                $centers = [];
                while ($row = $result->fetch_assoc()) {
                    $distance = calculateDistance(
                        $userLat, 
                        $userLng, 
                        floatval($row['latitude']), 
                        floatval($row['longitude'])
                    );
                    
                    $row['distance_km'] = round($distance, 2);
                    $row['distance_meters'] = round($distance * 1000);
                    $row['estimated_time_minutes'] = round($distance / 5 * 60); // Assuming 5 km/h walking speed
                    $centers[] = $row;
                }
                
                // Sort by distance
                usort($centers, function($a, $b) {
                    return $a['distance_km'] <=> $b['distance_km'];
                });
                
                // Return nearest centers
                $nearest = array_slice($centers, 0, $limit);
                
                sendResponse([
                    'success' => true,
                    'user_location' => [
                        'latitude' => $userLat,
                        'longitude' => $userLng
                    ],
                    'nearest_centers' => $nearest,
                    'total_available' => count($centers)
                ]);
                
            } else {
                // Get all evacuation centers
                $query = "SELECT * FROM evacuation_centers ORDER BY city, name";
                $result = $conn->query($query);
                
                $centers = [];
                while ($row = $result->fetch_assoc()) {
                    $centers[] = $row;
                }
                
                sendResponse([
                    'success' => true,
                    'total' => count($centers),
                    'centers' => $centers
                ]);
            }
            break;
            
        case 'POST':
            // Add new evacuation center
            if (!isset($input['name']) || !isset($input['latitude']) || !isset($input['longitude'])) {
                sendResponse(['success' => false, 'error' => 'Missing required fields'], 400);
            }
            
            $stmt = $conn->prepare("
                INSERT INTO evacuation_centers 
                (name, address, barangay, city, latitude, longitude, capacity, status, contact_number, facilities) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->bind_param(
                'ssssddisss',
                $input['name'],
                $input['address'] ?? '',
                $input['barangay'] ?? '',
                $input['city'] ?? 'Caloocan City',
                $input['latitude'],
                $input['longitude'],
                $input['capacity'] ?? 100,
                $input['status'] ?? 'Available',
                $input['contact_number'] ?? '',
                $input['facilities'] ?? ''
            );
            
            if ($stmt->execute()) {
                sendResponse([
                    'success' => true,
                    'message' => 'Evacuation center added successfully',
                    'id' => $conn->insert_id
                ], 201);
            } else {
                sendResponse(['success' => false, 'error' => $conn->error], 500);
            }
            break;
            
        case 'PUT':
            // Update evacuation center
            if (preg_match('/\/(\d+)$/', $path, $matches)) {
                $id = $matches[1];
                
                $updates = [];
                $types = '';
                $values = [];
                
                $allowedFields = ['name', 'address', 'barangay', 'city', 'latitude', 'longitude', 
                                 'capacity', 'status', 'contact_number', 'facilities'];
                
                foreach ($allowedFields as $field) {
                    if (isset($input[$field])) {
                        $updates[] = "$field = ?";
                        
                        if (in_array($field, ['latitude', 'longitude'])) {
                            $types .= 'd';
                            $values[] = floatval($input[$field]);
                        } elseif ($field === 'capacity') {
                            $types .= 'i';
                            $values[] = intval($input[$field]);
                        } else {
                            $types .= 's';
                            $values[] = $input[$field];
                        }
                    }
                }
                
                if (empty($updates)) {
                    sendResponse(['success' => false, 'error' => 'No fields to update'], 400);
                }
                
                $values[] = $id;
                $types .= 'i';
                
                $sql = "UPDATE evacuation_centers SET " . implode(', ', $updates) . " WHERE id = ?";
                $stmt = $conn->prepare($sql);
                $stmt->bind_param($types, ...$values);
                
                if ($stmt->execute()) {
                    sendResponse([
                        'success' => true,
                        'message' => 'Evacuation center updated successfully'
                    ]);
                } else {
                    sendResponse(['success' => false, 'error' => $conn->error], 500);
                }
            }
            break;
            
        case 'DELETE':
            // Delete evacuation center
            if (preg_match('/\/(\d+)$/', $path, $matches)) {
                $id = $matches[1];
                
                $stmt = $conn->prepare("DELETE FROM evacuation_centers WHERE id = ?");
                $stmt->bind_param('i', $id);
                
                if ($stmt->execute()) {
                    sendResponse([
                        'success' => true,
                        'message' => 'Evacuation center deleted successfully'
                    ]);
                } else {
                    sendResponse(['success' => false, 'error' => $conn->error], 500);
                }
            }
            break;
            
        default:
            sendResponse(['success' => false, 'error' => 'Method not allowed'], 405);
    }
    
} catch (Exception $e) {
    sendResponse(['success' => false, 'error' => $e->getMessage()], 500);
}

$conn->close();
?>
