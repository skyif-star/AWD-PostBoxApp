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

// Get unique regions, ignoring empty/null values, sorted alphabetically
$sql = "SELECT DISTINCT regionEN FROM street WHERE regionEN IS NOT NULL AND regionEN <> '' ORDER BY regionEN";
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
        // Push just the region string into the array
        $resultArray[] = $row['regionEN']; 
    }
    
    // Notice we use json_encode TWICE. 
    // The inner one turns the array into a string (because Angular uses JSON.parse)
    // The outer one wraps it in the standard status/success object.
    echo json_encode([
        "status" => "success",
        "REGIONS" => json_encode($resultArray) 
    ]);
} else {
    echo json_encode([
        "status" => "failed", 
        "errcode" => "3105", 
        "errmsg" => "No regions retrieved"
    ]);
}

$conn->close();
?>