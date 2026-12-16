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

// Get unique collection times, ignoring empty/null values, sorted chronologically
$sql = "SELECT DISTINCT weekdayCollectionTime FROM street WHERE weekdayCollectionTime IS NOT NULL AND weekdayCollectionTime <> '' ORDER BY weekdayCollectionTime";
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
        // Push just the time string into the array
        $resultArray[] = $row['weekdayCollectionTime']; 
    }
    
    // Match the double-json_encode pattern for Angular
    echo json_encode([
        "status" => "success",
        "weekdayBefore" => json_encode($resultArray) 
    ]);
} else {
    echo json_encode([
        "status" => "failed", 
        "errcode" => "3105", 
        "errmsg" => "No collection times retrieved"
    ]);
}

$conn->close();
?>