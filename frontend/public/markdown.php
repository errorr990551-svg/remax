<?php
// The same page address, answered as Markdown. .htaccess sends a request here when it says "Accept: text/markdown"
// and the page has a Markdown copy (index.md, written by agent_files.js). Browsers and search engines never ask for
// Markdown, so they keep getting the page itself.

/** How much the visitor wants a type: its q value in the Accept header, 0 when it is not named */
function wanted(string $type): float {
    foreach (explode(',', strtolower($_SERVER['HTTP_ACCEPT'] ?? '')) as $part) {
        $fields = array_map('trim', explode(';', $part));
        if ($fields[0] !== $type) continue;
        foreach ($fields as $field) if (str_starts_with($field, 'q=')) return (float) substr($field, 2);
        return 1.0;
    }
    return 0.0;
}

$page = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH) ?: '';
$folder = __DIR__ . $page;
if (!preg_match('~^/([a-z0-9-]+/)*$~', $page) || !is_file($folder . 'index.md')) {
    http_response_code(404);
    header('Content-Type: text/html; charset=utf-8');
    readfile(__DIR__ . '/404.html');
    exit;
}

$markdown = wanted('text/markdown') > 0 && wanted('text/markdown') >= wanted('text/html');
$file = $folder . ($markdown ? 'index.md' : 'index.html');
// Never kept by a cache, which could give the Markdown to the next visitor of this address
header('Cache-Control: private, no-store');
header('Expires: 0');
header('Vary: Accept');
header('Content-Type: text/' . ($markdown ? 'markdown' : 'html') . '; charset=utf-8');
header('Link: <https://remaxforge.com' . $page . '>; rel="canonical"');
header('Content-Length: ' . filesize($file));
if ($_SERVER['REQUEST_METHOD'] !== 'HEAD') readfile($file);
