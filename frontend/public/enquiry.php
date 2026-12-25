<?php
// The first way from the quote form to its server (src/assets/services/api.js): the visitor's network has just loaded
// the page from this domain, while some networks block the server's own workers.dev address. This file passes the
// enquiry on to POST /contact unchanged and returns the server's answer. It stores nothing and sends no mail itself.
// If it fails or stays silent, the form sends the enquiry to the server directly.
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
$status = $answer === false ? 502 : curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
// For the website's error log: what went wrong, never what the visitor wrote
if ($status >= 500) error_log("Quote form: the server did not take an enquiry ($status " . curl_error($ch) . ')');
if ($answer === false) stop(502);
http_response_code($status);
echo $answer;
