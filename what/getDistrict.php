<?php
// Prevent HTML warnings from breaking the JSON format
ini_set('display_errors', 0); 
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$server = "localhost";
$username = "root";
$password = "";
$dbname = "map";

$conn = new mysqli($server, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode([
        "status" => "failed", 
        "errcode" => "500", 
        "errmsg" => "DB Connection failed: " . $conn->connect_error
    ]);
    exit();
}

// Get unique districts, ignoring empty/null values, sorted alphabetically
$sql = "SELECT DISTINCT districtEN FROM street WHERE districtEN IS NOT NULL AND districtEN <> '' ORDER BY districtEN";
$result = $conn->query($sql);

if (!$result) {
    echo json_encode([
        "status" => "failed", 
        "errcode" => "1200", 
        "errmsg" => "SQL Error: " . $conn->error
    ]);
    exit();
}

$resultArray = array();

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        // Push just the district string into the array
        $resultArray[] = $row['districtEN']; 
    }
    
    // The inner json_encode turns the array into a string (for JSON.parse in Angular)
    // The outer json_encode wraps it in the standard status/success object.
    echo json_encode([
        "status" => "success",
        "DISTRICTS" => json_encode($resultArray) 
    ]);
} else {
    echo json_encode([
        "status" => "failed", 
        "errcode" => "3105", 
        "errmsg" => "No districts retrieved"
    ]);
}

$conn->close();
?>