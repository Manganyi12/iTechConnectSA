<?php
session_start();

// If user is logged in, destroy the session
if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true) {
    // Unset all session variables
    $_SESSION = [];

    // Destroy the session
    session_destroy();
}

// Redirect back to account page (or home)
header("Location: account.php");
exit;
?>

