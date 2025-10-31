<?php
$servername = "localhost";
$username = "root";       // Username phpMyAdmin (default: root)
$password = "";           // Password phpMyAdmin (default kosong)
$dbname = "fuzzybook";    // Nama database yang telah dibuat

// Koneksi ke database
$conn = new mysqli($servername, $username, $password, $dbname);

// Cek koneksi
if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}
?>