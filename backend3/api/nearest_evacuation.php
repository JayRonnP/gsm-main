<?php
// API to find nearest evacuation center
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once __DIR__ . '/../config.php';

// Calculate distance using Haversine formula
function calculateDistance($lat1, $lon1, $lat2, $lon2) {
    $earthRadius = 6371; // km
    
    $dLat = deg2rad($lat2 - $lat1);
    $dLon = deg2rad($lon2 - $lon1);
    
    $a = sin($dLat/2) * sin($dLat/2) +
         cos(deg2rad($lat1)) * cos(deg2rad($lat2)) *
         sin($dLon/2) * sin($dLon/2);
    
    $c = 2 * atan2(sqrt($a), sqrt(1-$a));
    
    return $earthRadius * $c;
}

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        
        // Get all evacuation centers
        if (!isset($_GET['userLat']) || !isset($_GET['userLng'])) {
            $query = "SELECT * FROM evacuation_center WHERE status = 'Available' ORDER BY id";
            $result = $conn->query($query);
            
            $centers = [];
            while ($row = $result->fetch_assoc()) {
                $centers[] = $row;
            }
            
            echo json_encode([
                'success' => true,
                'total' => count($centers),
                'centers' => $centers
            ]);
            exit;
        }
        
        // Find nearest centers
        $userLat = floatval($_GET['userLat']);
        $userLng = floatval($_GET['userLng']);
        
        $query = "SELECT * FROM evacuation_center WHERE status = 'Available'";
        $result = $conn->query($query);
        
        $centers = [];
        while ($row = $result->fetch_assoc()) {
            $distance = calculateDistance(
                $userLat,
                $userLng,
                floatval($row['lat']),
                floatval($row['lng'])
            );
            
            $row['distance_km'] = round($distance, 2);
            $row['distance_m'] = round($distance * 1000);
            $row['walk_time_min'] = round(($distance / 5) * 60); // 5 km/h walking
            $centers[] = $row;
        }
        
        // Sort by distance
        usort($centers, function($a, $b) {
            return $a['distance_km'] <=> $b['distance_km'];
        });
        
        echo json_encode([
            'success' => true,
            'user_location' => [
                'lat' => $userLat,
                'lng' => $userLng
            ],
            'nearest' => $centers[0] ?? null,
            'all_centers' => array_slice($centers, 0, 5)
        ]);
        
    } else {
        echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    }
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>
