<?php
// The MCP server of remaxforge.com for AI tools, at https://remaxforge.com/mcp (rule 3g-2 in .htaccess).
//
// It looks things up and answers, nothing else: it finds pages, returns a page as Markdown and gives flange sizes.
// It sends no enquiry, holds no price and no contact detail, keeps no session and stores nothing.
// Its texts and tables are made in the build (agent_files.js) and lie in /agent/, which is closed to visitors.
//
// Protocol: version 2026-07-28, where every request stands alone, and the older versions that begin with "initialize".
declare(strict_types=1);
ini_set('display_errors', '0');

const SITE = 'https://remaxforge.com';
const VERSION = '2026-07-28';
const OLDER = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const META = 'io.modelcontextprotocol/';
const JSON = JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR;

function reply(int $status, ?string $body = null, string $type = 'application/json'): never
{
    http_response_code($status);
    if ($body !== null) {
        header("Content-Type: $type");
        echo $body;
    }
    exit;
}

function data(string $name, bool $assoc = true): mixed
{
    return json_decode(file_get_contents(__DIR__ . "/agent/$name.json"), $assoc, 32, JSON_THROW_ON_ERROR);
}

// ---------------------------------------------------------------- the three tools

/** Tells the AI tool what is wrong with its input, so that it can try again */
class Problem extends Exception
{
}

function text_input(array $input, string $name, int $max): string
{
    $value = $input[$name] ?? '';
    $value = is_int($value) || is_float($value) ? (string) $value : $value;
    if (!is_string($value) || trim($value) === '') {
        throw new Problem("\"$name\" is missing. It must be a text.");
    }
    if (strlen($value) > $max) {
        throw new Problem("\"$name\" is too long: $max characters at most.");
    }
    return trim($value);
}

/** Same as words() in agents/search.js */
function words(string $text): string
{
    $text = strtolower(strtr($text, ['½' => ' 1/2', '¼' => ' 1/4', '¾' => ' 3/4', 'İ' => 'I', 'ğ' => 'g']));
    $text = preg_replace(['/[^a-z0-9]+/', '/(?<=[a-z])(?=\d)|(?<=\d)(?=[a-z])/', '/(?<=[a-z]{3})s\b/'], [' ', ' ', ''], $text);
    return ' ' . trim($text) . ' ';
}

const FILLER = ['a', 'an', 'the', 'of', 'for', 'in', 'to', 'and', 'or', 'is', 'are', 'what', 'which', 'how', 'do', 'does', 'you', 'i', 'we',
    'my', 'our', 'need', 'want', 'with', 'at', 'by', 'from', 'can', 'me', 'please', 'near', 'about', 'find', 'buy', 'remax', 'forge'];
// other words for the same thing (1), or words that a good answer often has (0.5)
const ALSO = ['sorf' => ['slip on', 1], 'wnrf' => ['weld neck', 1], 'blrf' => ['blind', 1], 'swrf' => ['socket weld', 1], 'ljrf' => ['lap joint', 1],
    'ljff' => ['lap joint', 1], 'screwed' => ['threaded', 1], 'ss' => ['stainless steel', 1], 'cs' => ['carbon steel', 1], 'ansi' => ['asme', 1],
    'uae' => ['united arab emirates', 1], 'usa' => ['united states', 1], 'quote' => ['contact', 1], 'quotation' => ['contact', 1], 'enquiry' => ['contact', 1],
    'inquiry' => ['contact', 1], 'phone' => ['contact', 1], 'email' => ['contact', 1], 'price' => ['contact', 0.5], 'cost' => ['contact', 0.5],
    'company' => ['about', 1], 'supplier' => ['manufacturer', 0.5], 'manufacturer' => ['supplier', 0.5]];

/** [address, title, description] of the best pages for a question */
function find_pages(string $query, int $limit): array
{
    $asked = array_filter(preg_split('/\s+/', strtolower($query)), fn($w) => !in_array(trim($w, '?!.,;:"\''), FILLER, true));
    $line = words(implode(' ', $asked ?: [$query]));
    $single = array_values(array_unique(explode(' ', trim($line))));
    $row = explode(' ', trim($line));
    $terms = array_fill_keys(array_map(fn($w) => " $w ", $single), 1.0);
    for ($i = 1; $i < count($row); $i++) {
        $terms[" {$row[$i - 1]} {$row[$i]} "] = 0.7;
    }
    foreach ($single as $word) {
        if (isset(ALSO[$word])) {
            $terms += [words(ALSO[$word][0]) => ALSO[$word][1]];
        }
    }
    $pages = data('pages');
    $hits = [];
    foreach ($terms as $term => $worth) {
        foreach ($pages as $n => $page) {
            $score = (str_contains($page[4], $term) ? 5 : 0) + (str_contains($page[5], $term) ? 4 : 0)
                + (str_contains($page[6], $term) ? 2 : 0) + (str_contains($page[7], $term) ? 1.5 : 0);
            if ($score) {
                $hits[$term][$n] = $score * $worth;
            }
        }
    }
    $score = [];
    $found = [];
    $all = 0.0;
    foreach ($hits as $term => $list) {
        $rare = log(1 + count($pages) / count($list)) * $terms[$term];
        $all += $rare;
        foreach ($list as $n => $points) {
            $score[$n] = ($score[$n] ?? 0) + $points * $rare;
            $found[$n] = ($found[$n] ?? 0) + $rare;
        }
    }
    // a page with every word goes before a page with one of them, and so does a page that is about just this ("cuttack")
    foreach ($score as $n => $points) {
        $name = explode(' ', trim($pages[$n][8]));
        $score[$n] = $points * $pages[$n][3] * (0.2 + 0.8 * $found[$n] / $all) * ($name !== [''] && !array_diff($name, $single) ? 1.5 : 1);
    }
    arsort($score);
    return array_map(fn($n) => $pages[$n], array_slice(array_keys($score), 0, $limit));
}

function page_list(array $pages): string
{
    return implode("\n", array_map(fn($p) => "- [{$p[1]}](" . SITE . "{$p[0]})\n  {$p[2]}", $pages));
}

function search_pages(array $input): string
{
    $query = text_input($input, 'query', 200);
    $limit = $input['limit'] ?? 8;
    if (!is_int($limit) || $limit < 1 || $limit > 20) {
        throw new Problem('"limit" must be a whole number from 1 to 20.');
    }
    $pages = find_pages($query, $limit);
    return $pages ? page_list($pages) : 'No page fits these words. Try other words, or see the list of main pages: ' . SITE . '/llms.txt';
}

function read_page(array $input): string
{
    $url = text_input($input, 'url', 300);
    $parts = parse_url(match (true) {
        (bool) preg_match('~^(https?://|/)~i', $url) => $url,
        (bool) preg_match('~^(www\.)?remaxforge\.com(/|$)~i', $url) => "https://$url",
        default => "/$url",
    });
    if (!$parts || !in_array(strtolower($parts['host'] ?? 'remaxforge.com'), ['remaxforge.com', 'www.remaxforge.com'], true)) {
        throw new Problem('This tool reads pages of ' . SITE . ' only.');
    }
    $path = rtrim(strtolower(preg_replace('~/index\.(html|md)$~i', '', $parts['path'] ?? '/')), '/') . '/';
    if (preg_match('~^/([a-z0-9-]+/)*$~', $path) && is_file(__DIR__ . "{$path}index.md")) {
        return file_get_contents(__DIR__ . "{$path}index.md");
    }
    $like = find_pages(strtr($path, '/-', '  '), 3);
    throw new Problem("There is no page at $path." . ($like ? " Pages with similar words:\n" . page_list($like) : ''));
}

/** "1-1/2", "1 1/2", "1.5" or "4" as a number, 0 if there is none */
function inches(string $text): float
{
    return preg_match('~(?:(\d+)[\s-]+)?(\d+)/(\d+)~', $text, $m) && $m[3] > 0 ? (int) $m[1] + $m[2] / $m[3]
        : (preg_match('/\d+(\.\d+)?/', $text, $m) ? (float) $m[0] : 0.0);
}

function flange_standard(string $text): string
{
    $text = strtolower($text);
    $s = preg_replace('/[^a-z0-9]/', '', $text);
    return match (true) {
        (bool) preg_match('/en1092|din|bs4504|^(bs)?en$/', $s) => 'EN 1092-1',
        (bool) preg_match('/jis|b2220/', $s) => 'JIS B2220',
        (bool) preg_match('/bs[\s-]*10(?!\d)/', $text) => 'BS 10',
        (bool) preg_match('/series[\s-]*b\b|16\.?47[\s-]*b\b|api[\s-]*605/', $text) => 'ASME B16.47 Series B',
        (bool) preg_match('/series[\s-]*a\b|16\.?47[\s-]*a\b|sp[\s-]*44/', $text) => 'ASME B16.47 Series A',
        str_contains($s, 'b1647') => throw new Problem('ASME B16.47 has two bolt patterns. Say "ASME B16.47 Series A" or "ASME B16.47 Series B".'),
        (bool) preg_match('/b165|asme|ansi/', $s) => 'ASME B16.5',
        default => throw new Problem('Unknown standard. This tool knows ASME B16.5, ASME B16.47 Series A, ASME B16.47 Series B, EN 1092-1 (also for DIN 2501 and BS 4504), JIS B2220 and BS 10.'),
    };
}

const FLANGE_TYPES = ['weld neck' => '/weld ?neck|welding neck|^wn/', 'slip-on' => '/slip|^so/', 'blind' => '/blind|^bl/', 'threaded' => '/thread|screw|^th/',
    'socket weld' => '/socket|^sw/', 'lap joint' => '/lap|^lj/', 'plate' => '/plate/'];

function flange_dimensions(array $input): string
{
    $name = flange_standard(text_input($input, 'standard', 60));
    $asked = strtolower(strtr(text_input($input, 'size', 40), ['½' => ' 1/2', '¼' => ' 1/4', '¾' => ' 3/4']));
    $wanted = text_input($input, 'rating', 40);
    $type = null;
    if (($input['type'] ?? '') !== '') {
        $given = strtr(strtolower(text_input($input, 'type', 40)), '-_', '  ');
        foreach (FLANGE_TYPES as $label => $pattern) {
            $type ??= preg_match($pattern, $given) ? $label : null;
        }
        $type ?? throw new Problem('Unknown flange type. Use one of: ' . implode(', ', array_keys(FLANGE_TYPES)) . '.');
    }

    ['dn' => $dn, 'standards' => $standards] = data('flanges');
    ['rating' => $ratingWord, 'size' => $sizeWord, 'sizes' => $ratings, 'chart' => $chart] = $standards[$name];
    $label = fn(string $rating) => $ratingWord === 'JIS' ? $rating : "$ratingWord $rating";

    // the rating: a number, 10K, or the letter of a BS 10 table
    $rating = $name === 'BS 10' ? (preg_match('/\b([defh])\b/i', strtr($wanted, '-_', '  '), $m) ? strtoupper($m[1]) : '')
        : (preg_match('/\d+/', $wanted, $m) ? $m[0] . ($name === 'JIS B2220' ? 'K' : '') : '');
    $sizes = $ratings[$rating] ?? throw new Problem("$name: no \"$wanted\" in this table. It holds " . implode(', ', array_map($label, array_map('strval', array_keys($ratings)))) . '.');

    // the size: the table counts in inches or in DN, the question may do either
    $metric = (bool) preg_match('/\b(dn|nb|mm)|\d\s*(mm|nb|a)\b/', $asked);
    $imperial = (bool) preg_match('/nps|inch|\bin\b|\d\s*in\b|["″”]/', $asked);
    $number = inches($asked);
    $byInch = fn() => array_filter($dn, fn($nps) => $number > 0 && abs(inches($nps) - $number) < 0.001);
    $counted = $sizeWord === 'NPS' || $sizeWord === 'inch';
    $tries = $counted
        ? array_merge($metric ? [] : $byInch(), $imperial ? [] : [$dn[(string) $number] ?? ''])
        : array_merge($imperial ? [] : [(string) $number], $metric ? [] : array_map('strval', array_keys($byInch())));
    $size = null;
    foreach ($tries as $try) {
        $size ??= isset($sizes[$try]) ? (string) $try : null;
    }
    if ($size === null) {
        $other = $name === 'ASME B16.5' && $number >= 26 ? ' ASME B16.5 ends at NPS 24. From NPS 26 use ASME B16.47 Series A or Series B.' : '';
        $other = str_starts_with($name, 'ASME B16.47') && $number <= 24 ? ' Up to NPS 24 use ASME B16.5.' : $other;
        $held = array_map('strval', array_keys($sizes));
        usort($held, fn($a, $b) => inches($a) <=> inches($b));
        throw new Problem("$name {$label($rating)} has no size \"$asked\" in this table. It holds $sizeWord " . implode(', ', $held) . ".$other");
    }

    $entry = $sizes[$size];
    $types = $entry['types'] ?? [];
    $lines = fn(array $rows) => implode("\n", array_map(fn($r) => "- {$r[0]}: {$r[1]}", $rows));
    $title = "$name, {$label($rating)}, " . match ($sizeWord) {
        'NPS' => "NPS $size (DN " . array_search($size, $dn, true) . ')',
        'inch' => "$size inch",
        'A' => "{$size}A",
        default => "DN $size",
    };
    $out = ["# $title", $lines($entry['rows'])];
    $notes = array_filter([$entry['note'] ?? '', $standards[$name]['note'] ?? '']);
    if ($type !== null) {
        $match = array_filter($types, fn($t) => str_ends_with($t, $type), ARRAY_FILTER_USE_KEY);
        if (!$match) {
            array_unshift($notes, str_starts_with($name, 'ASME')
                ? "$name does not list a $type flange in this size and class. It lists: " . implode(', ', array_keys($types)) . '.'
                : "This table does not hold the thickness of a $type flange. The bolt pattern is the same for every type.");
        }
        $types = $match;
    }
    foreach ($types as $t => $rows) {
        $out[] = '## ' . ucfirst($t) . "\n\n" . $lines($rows);
    }
    $out[] = implode("\n", $notes);
    $out[] = 'Chart: ' . SITE . "$chart\nCheck the size against the standard before you order or machine. For a written quote, the buyer fills in the form at " . SITE . '/contact/.';
    return implode("\n\n", array_filter($out));
}

// ---------------------------------------------------------------- the protocol

function fault(mixed $id, int $status, int $code, string $message, ?array $data = null): array
{
    return [$status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message] + ($data ? ['data' => $data] : [])]];
}

/** Checks a request of version 2026-07-28. Null if all is well, otherwise the answer. */
function check_request(mixed $id, string $method, array $params): ?array
{
    $header = fn(string $name) => isset($_SERVER["HTTP_$name"]) ? trim($_SERVER["HTTP_$name"]) : null;
    $meta = is_array($params['_meta'] ?? null) ? $params['_meta'] : [];
    $version = $meta[META . 'protocolVersion'] ?? null;
    $sent = $header('MCP_PROTOCOL_VERSION');
    if (!is_string($version) && $sent !== null && $sent !== VERSION) {
        $version = $sent;
    }
    if (is_string($version) && $sent !== null && $sent !== $version) {
        return fault($id, 400, -32020, 'The header MCP-Protocol-Version differs from the version in _meta');
    }
    if (is_string($version) && $version !== VERSION) {
        return fault($id, 400, -32022, "Unsupported protocol version: $version", ['supported' => [VERSION, ...OLDER], 'requested' => $version]);
    }
    if (!is_string($version) || !is_array($meta[META . 'clientCapabilities'] ?? null)) {
        return fault($id, 400, -32602, 'params._meta must hold ' . META . 'protocolVersion and ' . META . 'clientCapabilities');
    }
    if ($header('MCP_METHOD') !== $method) {
        return fault($id, 400, -32020, 'The header Mcp-Method must be the method of the request');
    }
    if ($method === 'tools/call' && $header('MCP_NAME') !== ($params['name'] ?? null)) {
        return fault($id, 400, -32020, 'The header Mcp-Name must be the name of the tool');
    }
    return null;
}

/** [HTTP status, answer] for one message. Messages that expect no answer get none. */
function answer(mixed $message): array
{
    if (!is_array($message) || ($message['jsonrpc'] ?? null) !== '2.0') {
        return fault(null, 400, -32600, 'This is not a JSON-RPC 2.0 message');
    }
    $method = $message['method'] ?? null;
    $id = $message['id'] ?? null;
    if (!is_string($method)) {
        return isset($message['result']) || isset($message['error']) ? [202, null] : fault(is_scalar($id) ? $id : null, 400, -32600, 'The message has no method');
    }
    if ($id === null && !array_key_exists('id', $message)) {
        return [202, null];
    }
    if (!is_string($id) && !is_int($id) && !is_float($id)) {
        return fault(null, 400, -32600, 'The id must be a text or a number');
    }
    $params = $message['params'] ?? [];
    if (!is_array($params)) {
        return fault($id, 400, -32602, 'params must be an object');
    }

    $sent = trim($_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? '');
    $new = isset($params['_meta'][META . 'protocolVersion']) || $method === 'server/discover' || ($sent !== '' && !in_array($sent, OLDER, true));
    if ($new && ($wrong = check_request($id, $method, $params))) {
        return $wrong;
    }

    $server = data('server', false);
    $can = ['tools' => new stdClass()];
    $extra = $new ? ['resultType' => 'complete', '_meta' => [META . 'serverInfo' => $server->info]] : [];
    $keep = $new ? ['ttlMs' => 3600000, 'cacheScope' => 'public'] : [];
    $result = match (true) {
        $method === 'tools/list' => ['tools' => $server->tools] + $keep,
        $method === 'tools/call' => call_tool($params, $server->tools),
        $new && $method === 'server/discover' => ['supportedVersions' => [VERSION, ...OLDER], 'capabilities' => $can, 'instructions' => $server->instructions] + $keep,
        !$new && $method === 'ping' => new stdClass(),
        !$new && $method === 'initialize' => [
            'protocolVersion' => in_array($params['protocolVersion'] ?? null, OLDER, true) ? $params['protocolVersion'] : OLDER[0],
            'capabilities' => $can,
            'serverInfo' => $server->info,
            'instructions' => $server->instructions,
        ],
        default => null,
    };
    if ($result === null) {
        return fault($id, $new ? 404 : 200, -32601, "Method not found: $method");
    }
    if ($result === false) {
        return fault($id, 200, -32602, 'Unknown tool. Tools: ' . implode(', ', array_column($server->tools, 'name')));
    }
    return [200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => is_array($result) ? $result + $extra : $result]];
}

/** The answer of a tool, false if there is no such tool */
function call_tool(array $params, array $tools): array|false
{
    $name = $params['name'] ?? null;
    if (!in_array($name, array_column($tools, 'name'), true)) {
        return false;
    }
    $input = $params['arguments'] ?? [];
    try {
        $text = is_array($input) ? $name($input) : throw new Problem('"arguments" must be an object.');
        return ['content' => [['type' => 'text', 'text' => $text]], 'isError' => false];
    } catch (Problem $problem) {
        return ['content' => [['type' => 'text', 'text' => $problem->getMessage()]], 'isError' => true];
    }
}

// ---------------------------------------------------------------- the request

header('Access-Control-Allow-Origin: *');
header('X-Robots-Tag: noindex');
header('X-Content-Type-Options: nosniff');

// The card, by which AI tools learn about this server before they connect: /mcp/server-card
if (isset($_GET['card'])) {
    header('Access-Control-Allow-Methods: GET');
    header('Access-Control-Allow-Headers: Content-Type, If-None-Match');
    header('Access-Control-Expose-Headers: ETag');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        reply(204);
    }
    $card = file_get_contents(__DIR__ . '/.well-known/mcp/server-card.json');
    $tag = '"' . substr(sha1($card), 0, 16) . '"';
    header("ETag: $tag");
    header('Cache-Control: public, max-age=3600');
    header('Expires: ' . gmdate('D, d M Y H:i:s', time() + 3600) . ' GMT');
    str_contains($_SERVER['HTTP_IF_NONE_MATCH'] ?? '', $tag) ? reply(304) : reply(200, $card, 'application/mcp-server-card+json');
}

header('Cache-Control: no-store');
header('Expires: 0'); // or the server adds an hour of its own
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, Last-Event-ID, MCP-Protocol-Version, Mcp-Session-Id, Mcp-Method, Mcp-Name');
header('Access-Control-Max-Age: 86400');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    reply(204);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, OPTIONS');
    reply(405, "This address is for AI tools (Model Context Protocol, POST requests). The website is at " . SITE . "/\n", 'text/plain; charset=utf-8');
}

$body = file_get_contents('php://input', false, null, 0, 65537);
if (strlen($body) > 65536) {
    [$status, $answer] = fault(null, 413, -32600, 'The message is too long: 64 KB at most');
    reply($status, json_encode($answer, JSON));
}
try {
    $message = json_decode($body, true, 32, JSON_THROW_ON_ERROR);
} catch (JsonException) {
    [$status, $answer] = fault(null, 400, -32700, 'The body is not valid JSON');
    reply($status, json_encode($answer, JSON));
}
try {
    if (is_array($message) && $message && array_is_list($message)) {
        // version 2025-03-26 allows several messages in one request
        $answers = count($message) > 10 ? [fault(null, 400, -32600, 'At most 10 messages in one request')[1]]
            : array_values(array_filter(array_map(fn($m) => answer($m)[1], $message)));
        [$status, $answer] = [$answers ? 200 : 202, $answers ?: null];
    } else {
        [$status, $answer] = answer($message);
    }
    $answer = $answer === null ? null : json_encode($answer, JSON);
} catch (Throwable $error) {
    error_log('mcp.php: ' . $error->getMessage());
    $id = is_array($message) && isset($message['id']) && is_scalar($message['id']) ? $message['id'] : null;
    [$status, $answer] = fault($id, 500, -32603, 'Internal error');
    $answer = json_encode($answer, JSON);
}
reply($status, $answer);
