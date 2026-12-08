<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    echo json_encode(['message' => 'Please submit your reservation using the booking form.']);
    exit;
}

function respond(int $status, string $message): never
{
    http_response_code($status);
    echo json_encode(['message' => $message]);
    exit;
}

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$phone = trim((string) ($_POST['phone'] ?? ''));
$guests = filter_var($_POST['guests'] ?? null, FILTER_VALIDATE_INT);
$date = trim((string) ($_POST['reservation_date'] ?? ''));
$time = trim((string) ($_POST['reservation_time'] ?? ''));
$notes = trim((string) ($_POST['notes'] ?? ''));

if (
    $name === '' || mb_strlen($name) < 2 || mb_strlen($name) > 100 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 190 ||
    mb_strlen($phone) < 7 || mb_strlen($phone) > 30 ||
    !preg_match('/^[+0-9().\-\s]+$/', $phone) ||
    $guests === false || $guests < 1 || $guests > 8 ||
    mb_strlen($notes) > 1000
) {
    respond(422, 'Please check your details and try again.');
}

$dateObject = DateTimeImmutable::createFromFormat('!Y-m-d', $date);
$dateErrors = DateTimeImmutable::getLastErrors();
if (
    $dateObject === false ||
    ($dateErrors !== false && ($dateErrors['warning_count'] > 0 || $dateErrors['error_count'] > 0)) ||
    $dateObject->format('Y-m-d') !== $date ||
    $date < (new DateTimeImmutable('today'))->format('Y-m-d')
) {
    respond(422, 'Please choose a valid date today or later.');
}

$allowedTimes = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];
if (!in_array($time, $allowedTimes, true)) {
    respond(422, 'Please choose one of the available reservation times.');
}

if ($date === (new DateTimeImmutable('today'))->format('Y-m-d')) {
    $reservationDateTime = DateTimeImmutable::createFromFormat('!Y-m-d H:i', $date . ' ' . $time);
    if ($reservationDateTime <= new DateTimeImmutable()) {
        respond(422, 'That time has already passed. Please choose a later time.');
    }
}

require __DIR__ . '/config.php';

try {
    $statement = $pdo->prepare(
        'INSERT INTO reservations (name, email, phone, guests, reservation_date, reservation_time, notes)
         VALUES (:name, :email, :phone, :guests, :reservation_date, :reservation_time, :notes)'
    );
    $statement->execute([
        ':name' => $name,
        ':email' => $email,
        ':phone' => $phone,
        ':guests' => $guests,
        ':reservation_date' => $date,
        ':reservation_time' => $time,
        ':notes' => $notes === '' ? null : $notes,
    ]);
} catch (PDOException $exception) {
    error_log('Mama Njeri reservation could not be saved: ' . $exception->getMessage());
    respond(500, 'We couldn’t save your reservation just now. Please call us to book.');
}

respond(201, 'Thanks, ' . $name . '! Your reservation request is in. We’ll be in touch to confirm.');
