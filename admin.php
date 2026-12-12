<?php
require_once "db.php";

$sql = "SELECT id, customer_name, phone, product_name, created_at FROM orders ORDER BY id DESC";
$result = $conn->query($sql);
?>
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>KORA HOME — Buyurtmalar ro'yxati</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f6f4f0;
      color: #222;
      margin: 0;
      padding: 30px;
    }
    .box {
      max-width: 1000px;
      margin: 0 auto;
      background: #ffffff;
      padding: 24px;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
    }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 10px;
    }
    h1 {
      margin: 0;
      font-size: 24px;
    }
    a.btn {
      text-decoration: none;
      background: #6b4c35;
      color: #fff;
      padding: 10px 16px;
      border-radius: 8px;
      font-size: 14px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      border: 1px solid #e2ddd5;
      padding: 12px;
      text-align: left;
      font-size: 14px;
    }
    th {
      background-color: #efeae2;
    }
    tr:nth-child(even) {
      background-color: #faf8f5;
    }
  </style>
</head>
<body>
  <div class="box">
    <div class="top">
      <h1>Kelgan buyurtmalar</h1>
      <a href="index.html" class="btn">Saytga qaytish</a>
    </div>

    <table>
      <thead>
        <tr>
          <th>№</th>
          <th>Mijoz ismi</th>
          <th>Telefon</th>
          <th>Mebel va izoh</th>
          <th>Sana va vaqt</th>
        </tr>
      </thead>
      <tbody>
        <?php if ($result && $result->num_rows > 0): ?>
          <?php while ($row = $result->fetch_assoc()): ?>
            <tr>
              <td><?= htmlspecialchars($row["id"]) ?></td>
              <td><?= htmlspecialchars($row["customer_name"]) ?></td>
              <td><?= htmlspecialchars($row["phone"]) ?></td>
              <td><?= htmlspecialchars($row["product_name"]) ?></td>
              <td><?= htmlspecialchars($row["created_at"]) ?></td>
            </tr>
          <?php endwhile; ?>
        <?php else: ?>
          <tr>
            <td colspan="5">Hozircha buyurtmalar yo'q.</td>
          </tr>
        <?php endif; ?>
      </tbody>
    </table>
  </div>
</body>
</html>
<?php
$conn->close();
?>