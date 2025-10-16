<?php
require_once 'config.php';

$email = 'admin@gsm.gov.ph';
$password = 'admin123';

$stmt = $conn->prepare("SELECT id, email, password, role FROM users WHERE email = ?");
$stmt->bind_param('s', $email);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if ($user) {
    echo "User found!\n";
    echo "Email: " . $user['email'] . "\n";
    echo "Role: " . $user['role'] . "\n";
    echo "Password hash exists: " . (!empty($user['password']) ? 'Yes' : 'No') . "\n";
    
    if (password_verify($password, $user['password'])) {
        echo "\n✓ Password verification: SUCCESS\n";
        echo "You can now log in with admin@gsm.gov.ph / admin123\n";
    } else {
        echo "\n✗ Password verification: FAILED\n";
        echo "Updating password...\n";
        
        $newHash = password_hash($password, PASSWORD_DEFAULT);
        $updateStmt = $conn->prepare("UPDATE users SET password = ? WHERE email = ?");
        $updateStmt->bind_param('ss', $newHash, $email);
        $updateStmt->execute();
        
        echo "Password updated! Try logging in now.\n";
    }
} else {
    echo "User not found. Creating admin user...\n";
    
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    $role = 'admin';
    $stmt = $conn->prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)");
    $stmt->bind_param('sss', $email, $hashedPassword, $role);
    $stmt->execute();
    
    echo "Admin user created!\n";
    echo "Email: admin@gsm.gov.ph\n";
    echo "Password: admin123\n";
}

$conn->close();
?>
