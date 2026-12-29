<?php
// The first way from the quote form to its server (src/assets/services/api.js): the visitor's network has just loaded
// the page from this domain, while some networks block the server's own workers.dev address. This file passes the
// enquiry on to POST /contact and returns the server's answer. It sends no mail itself. An attached file is checked
// here (type, content, size) and a copy is kept outside the website folder. If this file fails or stays silent, the
// form sends the enquiry to the server directly, which checks the file the same way (backend contactController.js).
$server = 'https://remax.errorr990551.workers.dev/api/contact';
$max = 15 * 1024 * 1024; // a 10 MB file is 13.4 MB as base64 text
$maxFile = 10 * 1024 * 1024;
$store = dirname(__DIR__) . '/rfq_uploads'; // beside the website folder (public_html), so never served or run

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function stop($status, $message = null) {
    http_response_code($status);
    exit(json_encode($message === null ? ['success' => false] : ['success' => false, 'message' => $message]));
}

// Bytes in a php.ini size such as "256M"
function bytes($size) {
    $n = (int) $size;
    switch (strtoupper(substr(trim($size), -1))) {
        case 'G': $n *= 1024; // falls through
        case 'M': $n *= 1024; // falls through
        case 'K': $n *= 1024;
    }
    return $n;
}

// The file a buyer attaches: a PDF, an Excel file (.xlsx) or a JPG, up to 10 MB, whose content is what its name says.
// Returns why it is refused ('' when it is fine); $bytes gets the file.
function refuse($file, $maxFile, &$bytes) {
    $kinds = [
        'pdf' => ['%PDF-', ['application/pdf'], ['application/pdf', 'application/x-pdf']],
        'xlsx' => ["PK\x03\x04", ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip', 'application/octet-stream'],
            ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip', 'application/x-zip-compressed', 'application/octet-stream']],
        'jpg' => ["\xFF\xD8\xFF", ['image/jpeg'], ['image/jpeg', 'image/pjpeg']],
    ];
    $name = is_object($file) && is_string($file->filename ?? null) ? $file->filename : '';
    $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
    $kind = $kinds[$ext === 'jpeg' ? 'jpg' : $ext] ?? null;
    if (!$kind) return 'Only PDF, Excel (.xlsx) and JPG files can be sent here.';
    $bytes = is_string($file->content ?? null) ? base64_decode($file->content, true) : false;
    if (!$bytes) return 'The file arrived empty or damaged.';
    if (strlen($bytes) > $maxFile) return 'The file is larger than 10 MB.';
    $said = $file->type ?? '';
    $real = strncmp($bytes, $kind[0], strlen($kind[0])) === 0
        && in_array((new finfo(FILEINFO_MIME_TYPE))->buffer($bytes), $kind[1], true)
        && ($ext !== 'xlsx' || (strpos($bytes, '[Content_Types].xml') !== false && strpos($bytes, 'xl/') !== false))
        && ($said === '' || in_array($said, $kind[2], true));
    return $real ? '' : 'The content of the file does not match its name. Only real PDF, Excel (.xlsx) and JPG files can be sent here.';
}

// A copy of the file under a random name. Returns that name, or '' when it was not kept (the mail still carries the file).
function keep($bytes, $ext, $store) {
    if (!is_dir($store) && !@mkdir($store, 0750, true)) return '';
    // shortcut: reads the whole folder for every file (fine for a few thousand files), clean the folder up or move
    // the copies elsewhere when it grows past that. Stops a flood of uploads from filling the hosting disk.
    $recent = 0;
    $total = 0;
    foreach (glob("$store/*") ?: [] as $f) {
        $total += filesize($f);
        if (filemtime($f) > time() - 600) $recent++;
    }
    if ($recent >= 20 || $total >= 2 * 1024 * 1024 * 1024) return '';
    $name = date('Ymd-His') . '-' . bin2hex(random_bytes(12)) . '.' . ($ext === 'jpeg' ? 'jpg' : $ext);
    if (file_put_contents("$store/$name", $bytes, LOCK_EX) === false) return '';
    chmod("$store/$name", 0640);
    return $name;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    stop(405);
}

// The hosting's own limit for a request (post_max_size) can be lower than what a 10 MB file needs
$limit = min($max, bytes(ini_get('post_max_size')) ?: $max);
$room = floor(($limit - 65536) * 3 / 4 / 104857.6) / 10; // MB of file in that, one decimal, rounded down
$tooLarge = 'The file is too large for our server' . ($limit < $max && $room > 0 ? ", which takes files up to $room MB." : '.');
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > $limit) stop(413, $tooLarge);
$body = file_get_contents('php://input', false, null, 0, $limit + 1);
if (strlen($body) > $limit) stop(413, $tooLarge);
$data = json_decode($body);
if (!is_object($data)) stop(400);

$refused = '';
if (isset($data->attachment)) {
    $refused = refuse($data->attachment, $maxFile, $bytes);
    // A file that follows its enquiry (request_type "file"): the visitor is told why it did not go through
    if ($refused && ($data->request_type ?? '') === 'file') stop(400, $refused);
    if ($refused) {
        // A file sent with the enquiry: the enquiry still goes through, without the file
        unset($data->attachment);
        $data->attachment_refused = $refused;
    } elseif (empty($data->website_hp)) {
        $kept = keep($bytes, strtolower(pathinfo($data->attachment->filename, PATHINFO_EXTENSION)), $store);
        if ($kept) $data->stored_file = $kept;
        else error_log('Quote form: the copy of an attached file was not kept');
    }
    unset($bytes);
    $body = json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
}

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
// Tells the form why the file is not in the mail
$reply = $refused ? json_decode($answer) : null;
if (is_object($reply)) {
    $reply->file_message = $refused;
    $answer = json_encode($reply, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
}
http_response_code($status);
echo $answer;
