<?php
// SQLite Database configuration for GSM Backend3
// This is a fallback when MySQL is not available

$dbPath = __DIR__ . '/gsm_database.sqlite';

try {
    // Create SQLite connection using PDO
    $pdo = new PDO('sqlite:' . $dbPath);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Create users table if not exists
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password TEXT,
            role TEXT DEFAULT 'user',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ");
    
    // Check if admin user exists
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM users WHERE email = ?");
    $stmt->execute(['admin@gsm.gov.ph']);
    
    if ($stmt->fetchColumn() == 0) {
        // Create default admin user
        $stmt = $pdo->prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)");
        $hashedPassword = password_hash('admin123', PASSWORD_DEFAULT);
        $stmt->execute(['admin@gsm.gov.ph', $hashedPassword, 'admin']);
    }
    
} catch (PDOException $e) {
    die(json_encode(['error' => 'Database error: ' . $e->getMessage()]));
}

// Helper function for mysqli-style queries (compatibility wrapper)
class SQLiteCompat {
    private $pdo;
    
    public function __construct($pdo) {
        $this->pdo = $pdo;
    }
    
    public function prepare($sql) {
        // Convert MySQL syntax to SQLite if needed
        $sql = str_replace('LIMIT 1', '', $sql);
        return new SQLiteStatement($this->pdo->prepare($sql));
    }
    
    public function set_charset($charset) {
        // SQLite doesn't need charset setting
        return true;
    }
}

class SQLiteStatement {
    private $stmt;
    
    public function __construct($stmt) {
        $this->stmt = $stmt;
    }
    
    public function bind_param($types, ...$params) {
        foreach ($params as $i => $param) {
            $this->stmt->bindValue($i + 1, $param);
        }
        return true;
    }
    
    public function execute() {
        return $this->stmt->execute();
    }
    
    public function get_result() {
        return new SQLiteResult($this->stmt);
    }
    
    public function close() {
        return true;
    }
}

class SQLiteResult {
    private $stmt;
    
    public function __construct($stmt) {
        $this->stmt = $stmt;
    }
    
    public function fetch_assoc() {
        return $this->stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    public function num_rows() {
        return $this->stmt->rowCount();
    }
}

$conn = new SQLiteCompat($pdo);

function closeConnection($conn) {
    // SQLite connections are automatically closed
    return true;
}
?>
