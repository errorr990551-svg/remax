<?php
// Second way for the quote form to reach its server. Some company networks block workers.dev addresses, so when the
// form gets no answer there it sends the enquiry here instead (src/assets/services/enquiry.js). This file passes it on
// unchanged and returns the server's answer. It stores nothing and sends no mail itself.
$server = 'https://remax.errorr990551.workers.dev/api/contact';
$max = 5 * 1024 * 1024;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function stop($status) {
    http_response_code($status);
    exit('{"success":false}');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    stop(405);
}
$body = file_get_contents('php://input', false, null, 0, $max + 1);
if (strlen($body) > $max) stop(413);
if (!is_array(json_decode($body, true))) stop(400);

$ch = curl_init($server);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $body,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Expect:'], // Expect: no one-second wait before a large body
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => 30,
]);
$answer = curl_exec($ch);
if ($answer === false) stop(502);
http_response_code(curl_getinfo($ch, CURLINFO_RESPONSE_CODE));
echo $answer;
