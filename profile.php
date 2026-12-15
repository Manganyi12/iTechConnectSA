<?php
session_start();

// Redirect to account page if not logged in
if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header("Location: account.php");
    exit;
}

$user = $_SESSION['user'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profile - iTechConnectSA</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
<header>
  <a href="index.html" class="logo">iTechConnectSA</a>
  <nav>
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="products.html">iPhones</a></li>
      <li><a href="macbooks.html">MacBooks</a></li>
      <li><a href="airpods.html">AirPods</a></li>
      <li><a href="watches.html">Watches</a></li>
      <li><a class="active" href="profile.php">Profile</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>
</header>

<section class="page">
  <h1>Profile</h1>
  <p><strong>Name:</strong> <?php echo htmlspecialchars($user["name"]); ?></p>
  <p><strong>Email:</strong> <?php echo htmlspecialchars($user["email"]); ?></p>
  <p><a class="btn" href="logout.php">Logout</a></p>
</section>
<!-- Footer -->
<footer>
  <p>&copy; 2026 iTechConnectSA. All Rights Reserved.</p>
  <p>Address: Alexandra, Johannesburg | Phone: <a href="tel:+27723718137">072 371 8137</a> | Email: <a href="mailto:tiyaniharmony@gmail.com">tiyaniharmony@gmail.com</a> | Facebook: Harmony Manganyi</p>
  
  <p class="demo-note">Demo store built for a university portfolio. No real orders or payments are processed.</p>
</footer>

</body>
</html>
