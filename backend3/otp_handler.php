<?php
// OTP Handler for Google Login
session_start();

// Headers (CORS + JSON)
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

// Handle OPTIONS preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/config.php';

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

// Generate 6-digit OTP
function generateOTP() {
    return str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
}

// Send OTP via email (using PHP mail or configure SMTP)
function sendOTPEmail($email, $otp, $userName = 'User') {
    $subject = "Your GoServePH Login OTP";
    $message = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #4A90E2, #4CAF50); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .otp-box { background: white; border: 2px solid #4A90E2; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0; }
            .otp-code { font-size: 32px; font-weight: bold; color: #4A90E2; letter-spacing: 5px; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>GoServePH</h1>
                <p>Government Services Management System</p>
            </div>
            <div class='content'>
                <h2>Hello, {$userName}!</h2>
                <p>You requested to sign in with Google. Please use the following One-Time Password (OTP) to complete your login:</p>
                <div class='otp-box'>
                    <div class='otp-code'>{$otp}</div>
                </div>
                <p><strong>This OTP is valid for 5 minutes.</strong></p>
                <p>If you didn't request this, please ignore this email or contact support if you have concerns.</p>
                <div class='footer'>
                    <p>© 2025 GoServePH - Government Services Management System</p>
                    <p>For inquiries: helpdesk@gov.ph | Call: 122</p>
                </div>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: GoServePH <noreply@goserve.ph>" . "\r\n";
    
    // For development: Log OTP instead of sending email
    if (getenv('APP_ENV') === 'development' || !mail($email, $subject, $message, $headers)) {
        error_log("OTP for {$email}: {$otp}");
        return true; // Return true for development
    }
    
    return true;
}

// Store OTP in database
function storeOTP($email, $otp, $conn) {
    try {
        // Create OTP table if not exists
        $createTable = "CREATE TABLE IF NOT EXISTS otp_codes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255) NOT NULL,
            otp VARCHAR(6) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            expires_at TIMESTAMP NOT NULL,
            verified BOOLEAN DEFAULT FALSE,
            INDEX idx_email (email),
            INDEX idx_expires (expires_at)
        )";
        $conn->query($createTable);
        
        // Delete old OTPs for this email
        $deleteStmt = $conn->prepare("DELETE FROM otp_codes WHERE email = ?");
        $deleteStmt->bind_param('s', $email);
        $deleteStmt->execute();
        $deleteStmt->close();
        
        // Insert new OTP (valid for 5 minutes)
        $expiresAt = date('Y-m-d H:i:s', time() + 300);
        $insertStmt = $conn->prepare("INSERT INTO otp_codes (email, otp, expires_at) VALUES (?, ?, ?)");
        $insertStmt->bind_param('sss', $email, $otp, $expiresAt);
        $result = $insertStmt->execute();
        $insertStmt->close();
        
        return $result;
    } catch (Exception $e) {
        error_log('OTP Storage Error: ' . $e->getMessage());
        return false;
    }
}

// Verify OTP
function verifyOTP($email, $otp, $conn) {
    try {
        $stmt = $conn->prepare("
            SELECT id FROM otp_codes 
            WHERE email = ? 
            AND otp = ? 
            AND expires_at > NOW() 
            AND verified = FALSE
            LIMIT 1
        ");
        $stmt->bind_param('ss', $email, $otp);
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        $stmt->close();
        
        if ($row) {
            // Mark OTP as verified
            $updateStmt = $conn->prepare("UPDATE otp_codes SET verified = TRUE WHERE id = ?");
            $updateStmt->bind_param('i', $row['id']);
            $updateStmt->execute();
            $updateStmt->close();
            return true;
        }
        
        return false;
    } catch (Exception $e) {
        error_log('OTP Verification Error: ' . $e->getMessage());
        return false;
    }
}

// Main request handler
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        sendResponse(false, 'Invalid JSON input', null, 400);
    }
    
    $action = $input['action'] ?? '';
    
    switch ($action) {
        case 'send_otp':
            $email = trim(strtolower($input['email'] ?? ''));
            
            if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
                sendResponse(false, 'Valid email is required', null, 400);
            }
            
            // Check if user exists
            $stmt = $conn->prepare("SELECT id, email FROM users WHERE email = ? LIMIT 1");
            $stmt->bind_param('s', $email);
            $stmt->execute();
            $result = $stmt->get_result();
            $user = $result->fetch_assoc();
            $stmt->close();
            
            if (!$user) {
                sendResponse(false, 'Email not found in our system', null, 404);
            }
            
            // Generate and store OTP
            $otp = generateOTP();
            
            if (!storeOTP($email, $otp, $conn)) {
                sendResponse(false, 'Failed to generate OTP', null, 500);
            }
            
            // Send OTP email
            if (sendOTPEmail($email, $otp)) {
                sendResponse(true, 'OTP sent successfully to your email', [
                    'email' => $email,
                    'otp_for_dev' => (getenv('APP_ENV') === 'development') ? $otp : null
                ]);
            } else {
                sendResponse(false, 'Failed to send OTP email', null, 500);
            }
            break;
            
        case 'verify_otp':
            $email = trim(strtolower($input['email'] ?? ''));
            $otp = trim($input['otp'] ?? '');
            
            if (empty($email) || empty($otp)) {
                sendResponse(false, 'Email and OTP are required', null, 400);
            }
            
            if (verifyOTP($email, $otp, $conn)) {
                // Get user data
                $stmt = $conn->prepare("SELECT id, email, role, created_at FROM users WHERE email = ? LIMIT 1");
                $stmt->bind_param('s', $email);
                $stmt->execute();
                $result = $stmt->get_result();
                $user = $result->fetch_assoc();
                $stmt->close();
                
                if ($user) {
                    // Set session variables
                    $_SESSION['user_id'] = $user['id'];
                    $_SESSION['email'] = $user['email'];
                    $_SESSION['role'] = $user['role'] ?? 'user';
                    $_SESSION['login_method'] = 'google_otp';
                    
                    sendResponse(true, 'OTP verified successfully', [
                        'user' => $user
                    ]);
                } else {
                    sendResponse(false, 'User not found', null, 404);
                }
            } else {
                sendResponse(false, 'Invalid or expired OTP', null, 401);
            }
            break;
            
        default:
            sendResponse(false, 'Invalid action', null, 400);
    }
} else {
    sendResponse(false, 'Method not allowed', null, 405);
}
?>
