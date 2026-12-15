<?php
// Harden the session cookie before starting the session
session_set_cookie_params([
  'httponly' => true,
  'samesite' => 'Lax',
  'secure'   => !empty($_SERVER['HTTPS']),
]);
session_start();
$message = "";

// Database settings. Set these as environment variables on your host.
// The defaults below match a local XAMPP install.
$dbHost = getenv('DB_HOST') ?: 'localhost';
$dbUser = getenv('DB_USER') ?: 'root';
$dbPass = getenv('DB_PASS') ?: '';
$dbName = getenv('DB_NAME') ?: 'iTechConnectSA';

mysqli_report(MYSQLI_REPORT_OFF);
$conn = @new mysqli($dbHost, $dbUser, $dbPass, $dbName);
if ($conn->connect_error) {
  error_log('Database connection failed: ' . $conn->connect_error);
  http_response_code(500);
  die('Sorry, accounts are unavailable right now. Please try again later.');
}
$conn->set_charset('utf8mb4');

// Handle signup
if (isset($_POST['signup'])) {
  $name  = trim($_POST['name'] ?? '');
  $email = trim($_POST['email'] ?? '');
  $plain = $_POST['password'] ?? '';

  if ($name === '' || mb_strlen($name) > 100) {
    $message = "Please enter your name (up to 100 characters).";
  } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) {
    $message = "Please enter a valid email address.";
  } elseif (strlen($plain) < 8) {
    $message = "Your password must be at least 8 characters long.";
  } else {
    $hash = password_hash($plain, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $name, $email, $hash);
    if ($stmt->execute()) {
      session_regenerate_id(true);
      $_SESSION['logged_in'] = true;
      $_SESSION['user'] = ["id" => $conn->insert_id, "name" => $name, "email" => $email];
      $stmt->close();
      header("Location: account.php");
      exit;
    } elseif ($stmt->errno === 1062) {
      $message = "An account with that email already exists. Please log in.";
    } else {
      error_log('Signup failed: ' . $stmt->error);
      $message = "Something went wrong. Please try again.";
    }
    $stmt->close();
  }
}

// Handle login
if (isset($_POST['login'])) {
  $email = trim($_POST['email'] ?? '');
  $plain = $_POST['password'] ?? '';

  $stmt = $conn->prepare("SELECT id, name, password FROM users WHERE email = ?");
  $stmt->bind_param("s", $email);
  $stmt->execute();
  $row = $stmt->get_result()->fetch_assoc();
  $stmt->close();

  if ($row && password_verify($plain, $row['password'])) {
    session_regenerate_id(true);
    $_SESSION['logged_in'] = true;
    $_SESSION['user'] = ["id" => $row['id'], "name" => $row['name'], "email" => $email];
    header("Location: account.php");
    exit;
  }
  // Same message for unknown email and wrong password
  $message = "Incorrect email or password.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account - iTechConnectSA</title>
  <link rel="stylesheet" href="css/style.css">
  <script>
    function toggleAccountMenu() {
      const dropdown = document.getElementById("account-dropdown");
      dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    }
  </script>
</head>
<body>
<header>
  <a href="index.html" class="logo">
    <img src="images/logo22.png" alt="iTechConnectSA Logo" style="height:40px;"> iTechConnectSA
  </a>

  <div class="header-right">
    <nav>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="products.html">iPhones</a></li>
        <li><a href="macbooks.html">MacBooks</a></li>
        <li><a href="airpods.html">AirPods</a></li>
        <li><a href="watches.html">Watches</a></li>
        <li><a class="active" href="account.php">Account</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>

    <!-- Greeting when logged in -->
    <?php if (isset($_SESSION['logged_in']) && $_SESSION['logged_in']): ?>
      <span style="margin-right:15px; color:#0f0; font-weight:bold;">
        Welcome, <?php echo htmlspecialchars($_SESSION['user']['name']); ?>!
      </span>
    <?php endif; ?>

   <!-- 👤 Account Icon with dropdown -->
   <div class="account-icon">
     <img src="images/profile1.png" 
          alt="Account" 
          style="width:22px; height:22px; filter:invert(1); cursor:pointer;"
          onclick="toggleAccountMenu()">

     <div id="account-dropdown" class="account-dropdown" onclick="event.stopPropagation();">
       <?php if ($message) echo "<p style='color:red;'>" . htmlspecialchars($message) . "</p>"; ?>

       <?php if (isset($_SESSION['logged_in']) && $_SESSION['logged_in']): ?>
         <p>Hello, <strong><?php echo htmlspecialchars($_SESSION['user']['name']); ?></strong>!</p>
         <p><a href="profile.php">Profile</a></p>
         <a href="logout.php">Logout</a>
       <?php else: ?>
         <!-- Login Form -->
         <form method="POST">
           <h4>Log In</h4>
           <input type="email" name="email" placeholder="Email" required>
           <input type="password" name="password" placeholder="Password" required>
           <button type="submit" name="login">Log In</button>
         </form>

         <hr>

         <!-- Signup Form -->
         <form method="POST">
           <h4>Register</h4>
           <input type="text" name="name" placeholder="Full Name" required>
           <input type="email" name="email" placeholder="Email" required>
           <input type="password" name="password" placeholder="Password" required>
           <button type="submit" name="signup">Create Account</button>
         </form>
       <?php endif; ?>
     </div>
   </div>
  </div>
</header>

<section class="page">
  <h1>Welcome to iTechConnectSA</h1>
  <?php if (isset($_SESSION['logged_in']) && $_SESSION['logged_in']): ?>
    <p>You are logged in as <strong><?php echo htmlspecialchars($_SESSION['user']['name']); ?></strong>.</p>
  <?php else: ?>
    <p>Please use the profile icon to log in or register.</p>
  <?php endif; ?>
</section>
<!-- Footer -->
<footer>
  <p>&copy; 2026 iTechConnectSA. All Rights Reserved.</p>
  <p>Address: Alexandra, Johannesburg | Phone: <a href="tel:+27723718137">072 371 8137</a> | Email: <a href="mailto:tiyaniharmony@gmail.com">tiyaniharmony@gmail.com</a> | Facebook: Harmony Manganyi</p>
  
  <p class="demo-note">Demo store built for a university portfolio. No real orders or payments are processed.</p>
</footer>

</body>
</html>
