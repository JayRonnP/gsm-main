<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

include '../config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $sql = "SELECT * FROM evacuation_centers";
    $result = $conn->query($sql);
    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    echo json_encode($data);
} elseif ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $lat = $input['lat'];
    $lng = $input['lng'];
    $name = $input['name'] ?? 'Evacuation Center';
    $capacity = $input['capacity'] ?? 100;
    $status = $input['status'] ?? 'Available';
    $sql = "INSERT INTO evacuation_centers (lat, lng, name, capacity, status) VALUES (?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('ddsis', $lat, $lng, $name, $capacity, $status);
    if ($stmt->execute()) {
        echo json_encode(['id' => $stmt->insert_id, 'message' => 'Evacuation center added']);
    } else {
        echo json_encode(['error' => $stmt->error]);
    }
} elseif ($method === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
    $id = $_GET['id'];
    
    // Build dynamic update query based on provided fields
    $updates = [];
    $types = '';
    $params = [];
    
    if (isset($input['capacity'])) {
        $updates[] = 'capacity = ?';
        $types .= 'i';
        $params[] = $input['capacity'];
    }
    if (isset($input['status'])) {
        $updates[] = 'status = ?';
        $types .= 's';
        $params[] = $input['status'];
    }
    if (isset($input['name'])) {
        $updates[] = 'name = ?';
        $types .= 's';
        $params[] = $input['name'];
    }
    
    if (empty($updates)) {
        echo json_encode(['error' => 'No fields to update']);
        exit;
    }
    
    $sql = "UPDATE evacuation_centers SET " . implode(', ', $updates) . " WHERE id = ?";
    $types .= 'i';
    $params[] = $id;
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param($types, ...$params);
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Evacuation center updated']);
    } else {
        echo json_encode(['error' => $stmt->error]);
    }
} elseif ($method === 'DELETE') {
    $id = $_GET['id'];
    $sql = "DELETE FROM evacuation_centers WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('i', $id);
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Evacuation center deleted']);
    } else {
        echo json_encode(['error' => $stmt->error]);
    }
}

closeConnection($conn);
?>
