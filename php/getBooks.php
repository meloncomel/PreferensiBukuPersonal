<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

// Koneksi ke database
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "fuzzybook";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die(json_encode(["error" => "Koneksi gagal: " . $conn->connect_error]));
}

// Ambil filter dari query string
$genre = isset($_GET['genre']) ? trim($_GET['genre']) : '';
$subgenre = isset($_GET['subgenre']) ? trim($_GET['subgenre']) : '';
$language = isset($_GET['language']) ? trim($_GET['language']) : '';
$keyword = isset($_GET['keyword']) ? trim($_GET['keyword']) : '';

$where = [];
if ($genre !== '') $where[] = "genre LIKE '%" . $conn->real_escape_string($genre) . "%'";
if ($subgenre !== '') $where[] = "subgenre LIKE '%" . $conn->real_escape_string($subgenre) . "%'";
if ($language !== '') $where[] = "language LIKE '%" . $conn->real_escape_string($language) . "%'";
if ($keyword !== '') $where[] = "(title LIKE '%" . $conn->real_escape_string($keyword) . "%')";

$whereClause = '';
if (count($where) > 0) {
  $whereClause = "WHERE " . implode(" AND ", $where);
}

$sql = "SELECT DISTINCT title, year, pages, rating, popularity, language, genre, subgenre FROM books_1 $whereClause";
$result = $conn->query($sql);

if (!$result) {
  die(json_encode(["error" => "Query gagal: " . $conn->error]));
}

$rows = [];
while ($row = $result->fetch_assoc()) {
  $rows[] = $row;
}

echo json_encode($rows, JSON_UNESCAPED_UNICODE);
$conn->close();
?>
