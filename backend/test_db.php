<?php
// Database configuration
$databaseUrl = getenv('DATABASE_URL') ?: getenv('SUPABASE_DB_URL');

$dbHost = null;
$dbName = null;
$dbUser = null;
$dbPass = null;
$dbPort = null;

if ($databaseUrl) {
    $urlParts = parse_url($databaseUrl);
    if ($urlParts !== false) {
        $dbHost = $urlParts['host'] ?? null;
        $dbName = isset($urlParts['path']) ? ltrim($urlParts['path'], '/') : null;
        $dbUser = $urlParts['user'] ?? null;
        $dbPass = $urlParts['pass'] ?? null;
        $dbPort = isset($urlParts['port']) ? (string)$urlParts['port'] : null;
    }
}

define('DB_HOST', $dbHost ?: (getenv('DB_HOST') ?: 'aws-1-eu-north-1.pooler.supabase.com'));
define('DB_NAME', $dbName ?: (getenv('DB_NAME') ?: 'postgres'));
define('DB_USER', $dbUser ?: (getenv('DB_USER') ?: 'postgres.zbzjcivizurstfmjcura'));
define('DB_PASS', $dbPass ?: (getenv('DB_PASS') ?: 'akramredaayaaisha'));
define('DB_PORT', $dbPort ?: (getenv('DB_PORT') ?: '5432'));

// PDO Connection
try {
    $dsn = "pgsql:host=" . DB_HOST . ";port=" . DB_PORT . ";dbname=" . DB_NAME . ";sslmode=require;connect_timeout=5";
    $pdo = new PDO(
        $dsn,
        DB_USER,
        DB_PASS,
        array(
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_TIMEOUT => 10,
            PDO::ATTR_PERSISTENT => true
        )
    );
    
    // Test with a simple query
    $result = $pdo->query('SELECT 1');
    echo json_encode(['status' => 'success', 'message' => 'Database connection successful!']);
} catch (PDOException $e) {
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
}
?>
