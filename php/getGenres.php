<?php
include('db_connection.php');

// Ambil semua genre & subgenre unik
$sql = "SELECT DISTINCT genre, subgenre FROM books_1";
$result = $conn->query($sql);

$genres = [];
$subgenres = [];

if ($result->num_rows > 0) {
  while($row = $result->fetch_assoc()) {
    if (!in_array($row['genre'], $genres)) $genres[] = $row['genre'];
    if (!in_array($row['subgenre'], $subgenres)) $subgenres[] = $row['subgenre'];
  }
}

header('Content-Type: application/json');
echo json_encode([
  'genres' => $genres,
  'subgenres' => $subgenres
]);

$conn->close();
?>
