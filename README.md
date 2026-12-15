# iTechConnectSA

A demo online store for Apple devices (iPhones, MacBooks, AirPods and Watches), built as a university web project. It is a demo: no real orders or payments are processed and no card details are collected.

Live demo: https://i-tech-connect-sa.vercel.app/

## Features
- Product pages with storage and colour options, and live price updates
- Shopping cart saved in the browser, with delivery options and a running total
- Free delivery on orders of R20,000 or more
- Contact form and customer account pages (PHP and MySQL)

## Project structure
- `*.html`: store pages (static, work on any host, including Vercel)
- `script.js`: price tables, cart and checkout logic
- `css/style.css`: styling
- `account.php`, `profile.php`, `logout.php`, `contact.php`: PHP pages for accounts and the contact form
- `database/itechconnectsa.sql`: table structure for the `users` table (no data)

## Running everything locally (XAMPP)
1. Copy the project folder into `htdocs`.
2. In phpMyAdmin, create a database named `iTechConnectSA` and import `database/itechconnectsa.sql`.
3. Open `http://localhost/iTechConnectSA/index.html`.

The database settings are read from the environment variables `DB_HOST`, `DB_USER`, `DB_PASS` and `DB_NAME`. If they are not set, the XAMPP defaults are used (`localhost`, `root`, no password).

## Hosting notes
Vercel hosts the static pages only. It does not run PHP or MySQL, so the account and contact forms need a PHP host with a MySQL database to work online.

## Security notes
- Passwords are stored with `password_hash` and checked with `password_verify`.
- Database queries use prepared statements.
- Never commit real user data or database passwords to the repository.
