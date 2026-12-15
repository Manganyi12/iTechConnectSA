<?php
if($_SERVER["REQUEST_METHOD"] === "POST"){
  $name = htmlspecialchars($_POST["name"]);
  $email = htmlspecialchars($_POST["email"]);
  $message = nl2br(htmlspecialchars($_POST["message"]));
  echo "<!DOCTYPE html><html lang='en'><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width, initial-scale=1.0'><title>Thank you</title><link rel='stylesheet' href='css/style.css'></head><body>";
  echo "<section class='page'><h1>Thank you, $name!</h1><p>We will reply to <strong>$email</strong>.</p><h3>Your message:</h3><p>$message</p><p><a class='btn' href='index.html'>Back to Home</a></p></section>";
  echo "</body></html>";
} else {
  header("Location: contact.html");
  exit();
}
