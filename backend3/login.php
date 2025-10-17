<?php
// Government Services Management System - SQLite Version
session_start();

// Headers (CORS + JSON)
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

// Handle OPTIONS preflight request early
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}


// Use MySQL connection
require_once __DIR__ . '/config.php'; // provides $conn (mysqli)

// Response helper function
function sendResponse($success, $message, $data = null, $httpCode = 200) {
    http_response_code($httpCode);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data,
        'timestamp' => date('Y-m-d H:i:s')
    ]);
    exit();
}

// Input validation
function validateInput($data) {
    $errors = [];
    
    if (empty($data['email'])) {
        $errors[] = 'Email is required';
    } elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Invalid email format';
    }
    
    if (!isset($data['password']) || $data['password'] === '') {
        $errors[] = 'Password is required';
    }
    
    return $errors;
}

// Sanitize input
function sanitizeInput($data) {
    $sanitized = [];
    foreach ($data as $key => $value) {
        if (is_string($value)) {
            // Only trim; do not encode or strip for auth fields
            $clean = trim($value);
            if ($key === 'email') {
                // normalize email case without altering content
                $clean = strtolower($clean);
            }
            // do not modify password characters
            $sanitized[$key] = $clean;
        } else {
            $sanitized[$key] = $value;
        }
    }
    return $sanitized;
}

// User authentication against MySQL
function authenticateUser($email, $password, $conn) {
    try {
        $sql = "SELECT id, email, password, role, created_at FROM users WHERE email = ? LIMIT 1";
        $stmt = $conn->prepare($sql);
        if (!$stmt) {
            throw new Exception('Prepare failed: ' . $conn->error);
        }
        $stmt->bind_param('s', $email);
        $stmt->execute();
        $result = $stmt->get_result();
        $user = $result->fetch_assoc();
        $stmt->close();

        if (!$user) {
            return false;
        }

        $dbPass = $user['password'];
        $ok = false;
        if (!empty($dbPass)) {
            // Support both hashed and plain text passwords
            // Bcrypt hashes start with $2y$ and are 60 chars
            if (strlen($dbPass) === 60 && strpos($dbPass, '$2y$') === 0) {
                $ok = password_verify($password, $dbPass);
            } else {
                // Treat as plaintext
                $ok = hash_equals((string)$dbPass, (string)$password);
            }
        }

        if ($ok) {
            unset($user['password']);
            return $user;
        }
        return false;
    } catch (Throwable $e) {
        error_log('Authentication error: ' . $e->getMessage());
        return false;
    }
}

// Main request handler
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        sendResponse(false, 'Invalid JSON input', null, 400);
    }
    
    $sanitizedInput = sanitizeInput($input);
    $action = $sanitizedInput['action'] ?? 'login';
    
    // Handle verify_session without validation
    if ($action === 'verify_session') {
        if (isset($_SESSION['user_id']) && isset($_SESSION['email'])) {
            sendResponse(true, 'Session valid', [
                'user' => [
                    'id' => $_SESSION['user_id'],
                    'email' => $_SESSION['email'],
                    'role' => $_SESSION['role'] ?? 'user'
                ]
            ]);
        } else {
            sendResponse(false, 'No active session', null, 401);
        }
    }
    
    $errors = validateInput($sanitizedInput);
    
    if (!empty($errors)) {
        sendResponse(false, 'Validation failed', ['errors' => $errors], 400);
    }
    
    if (!$conn) {
        sendResponse(false, 'Database connection failed', null, 500);
    }
    
    switch ($action) {
        case 'login':
            if (empty($sanitizedInput['password'])) {
                sendResponse(false, 'Password is required for login', null, 400);
            }
            
            $user = authenticateUser($sanitizedInput['email'], $sanitizedInput['password'], $conn);
            
            if ($user) {
                // Set session variables
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['email'] = $user['email'];
                $_SESSION['role'] = $user['role'] ?? 'user';
                
                
                sendResponse(true, 'Login successful', [
                    'user' => $user,
                    'redirect' => 'dashboard.php'
                ]);
            } else {
                // Optional diagnostics when debug=1 is present (development only)
                if (isset($_GET['debug'])) {
                    $diag = ['reason' => 'invalid_credentials'];
                    // Check if email exists
                    $stmt = $conn->prepare("SELECT id, password FROM users WHERE email = ? LIMIT 1");
                    if ($stmt) {
                        $stmt->bind_param('s', $sanitizedInput['email']);
                        $stmt->execute();
                        $res = $stmt->get_result();
                        $row = $res->fetch_assoc();
                        $stmt->close();
                        if (!$row) {
                            $diag['detail'] = 'email_not_found';
                        } else {
                            $diag['detail'] = 'password_mismatch';
                            $diag['stored_password_length'] = strlen((string)$row['password']);
                            $diag['stored_password_is_hash'] = password_get_info((string)$row['password'])['algo'] !== 0;
                        }
                    }
                    sendResponse(false, 'Invalid email or password', $diag, 401);
                }
                sendResponse(false, 'Invalid email or password', null, 401);
            }
            break;
            
        case 'logout':
            // Clear session
            $_SESSION = array();
            if (ini_get("session.use_cookies")) {
                $params = session_get_cookie_params();
                setcookie(session_name(), '', time() - 42000,
                    $params["path"], $params["domain"],
                    $params["secure"], $params["httponly"]
                );
            }
            session_destroy();
            sendResponse(true, 'Logout successful', null);
            break;
        
        case 'check_email':
            try {
                $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? AND status = 'active'");
                $stmt->execute([$sanitizedInput['email']]);
                $user = $stmt->fetch();
                
                sendResponse(true, 'Email check completed', [
                    'exists' => (bool)$user
                ]);
            } catch (PDOException $e) {
                sendResponse(false, 'Database error', null, 500);
            }
            break;
            
        default:
            sendResponse(false, 'Invalid action', null, 400);
    }
} else {
    sendResponse(false, 'Method not allowed', null, 405);
}
?>
