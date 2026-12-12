<?php
require_once "db.php";

$name = trim($_POST["customer_name"] ?? "");
$phone = trim($_POST["phone"] ?? "");
$product = trim($_POST["product_name"] ?? "");

if ($name === "" || $phone === "" || $product === "") {
    echo "Iltimos, barcha maydonlarni toldiring!";
    exit;
}

$stmt = $conn->prepare("INSERT INTO orders (customer_name, phone, product_name) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $name, $phone, $product);

if ($stmt->execute()) {
    echo "Buyurtmangiz qabul qilindi va bazaga saqlandi!";
} else {
    echo "Saqlashda xato: " . $conn->error;
}

$stmt->close();
$conn->close();
?>