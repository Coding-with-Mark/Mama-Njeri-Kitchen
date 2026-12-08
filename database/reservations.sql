CREATE DATABASE IF NOT EXISTS mama_njeri
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE mama_njeri;

CREATE TABLE IF NOT EXISTS reservations (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    guests TINYINT UNSIGNED NOT NULL,
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    notes VARCHAR(1000) NULL,
    status ENUM('pending', 'confirmed', 'cancelled') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_reservations_datetime (reservation_date, reservation_time),
    INDEX idx_reservations_email (email)
) ENGINE=InnoDB;
