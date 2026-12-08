# Mama Njeri Restaurant Website

A responsive one-page website for a Kenyan restaurant. This school project uses HTML, CSS and JavaScript for the site, with PHP and MySQL for reservation requests.

**Designed and built by Mark Mwendwa**

## Project features

- Responsive page with restaurant story, services, food and drinks menus, opening hours, gallery, Friday offer, guest review and contact details.
- Food and drinks menu tabs, mobile navigation, sticky header and light/dark theme toggle.
- Subtle hero and scroll-in animations that respect reduced-motion preferences.
- Reservation form with browser-side checks, PHP validation, MySQL storage and accessible success/error toast notifications.
- Downloaded food and restaurant photographs stored locally in `images/`.

## Project structure

```text
Mama Njeri/
├── index.html                 # Opens the website in html/
├── html/
│   └── index.html             # Main page
├── css/
│   └── style.css              # Layout, responsive styles and themes
├── javascript/
│   └── script.js              # Menu tabs, navigation, theme and form behavior
├── php/
│   ├── config.php             # PDO connection to MySQL
│   └── reserve.php            # Validates and stores bookings
├── database/
│   └── reservations.sql       # Creates the database and reservations table
├── images/                    # Locally stored website photographs
└── screenshots/               # Supplied mobile page screenshots
```

## Run locally with XAMPP

1. Install XAMPP and copy the project folder into `C:\xampp\htdocs\`.
2. In the XAMPP Control Panel, start **Apache** and **MySQL**.
3. Open `http://localhost/phpmyadmin/`, choose **Import**, and select `database/reservations.sql`.
4. Visit `http://localhost/Mama%20Njeri/`. Use the Apache URL rather than opening the HTML file directly; the PHP reservation handler needs Apache.

The default connection in `php/config.php` is for a standard local XAMPP setup (`root`, no password). If your MySQL account uses different details, configure `DB_HOST`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` in the PHP environment.

## Check a reservation

Submit the form with a future date and an available time. A successful request is inserted into the `mama_njeri.reservations` table with `pending` status. In phpMyAdmin, open that table to verify the saved record. Invalid input is rejected by PHP as well as by the browser.

## Screenshots

These screenshots show the supplied mobile views of the homepage, services, menu and reservation form.

### Homepage

![Mama Njeri homepage on mobile](screenshots/home-mobile.png)

### Services

![Restaurant services section on mobile](screenshots/services-mobile.png)

### Menu

![Food and drinks menu on mobile](screenshots/menu-mobile.png)

### Reservation details

![Reservation introduction on mobile](screenshots/reservation-mobile.png)

### Booking form

![Restaurant booking form on mobile](screenshots/booking-form-mobile.png)

## Credits and project notes

- Restaurant photographs: [Unsplash](https://unsplash.com/), downloaded and stored in `images/`.
- Interface icons: [Bootstrap Icons](https://icons.getbootstrap.com/), loaded from jsDelivr.
