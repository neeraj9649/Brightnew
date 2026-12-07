<?php
// Relay only the website enquiry endpoints so the verified browser cookie is first-party.
declare(strict_types=1);

const API = 'https://bp.nsiif.in';
const COOKIE_NAME = 'bw_enquiry';
const UUID = '[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}';

header('Cache-Control: no-store');
header('Content-Type: application/json; charset=utf-8');

function fail_enquiry(int $status, string $message): void
{
    http_response_code($status);
    echo json_encode(['data' => null, 'msg' => $message, 'success' => false, 'statusCode' => $status]);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'] ?? '';
$session = $path === '/public/tour-enquiries/session';
$isPost = is_string($path) && preg_match(
    '~\A/public/tour-enquiries/(?:otp(?:/' . UUID . '/verify)?|session/(?:dismiss|submit))\z~D',
    $path
);
if (!(($session && $method === 'GET') || ($isPost && $method === 'POST'))) {
    fail_enquiry(404, 'Unknown enquiry endpoint.');
}

$headers = ['Accept: application/json'];
$token = $_COOKIE[COOKIE_NAME] ?? '';
if (is_string($token) && preg_match('/\A' . UUID . '\z/D', $token)) {
    $headers[] = 'Cookie: ' . COOKIE_NAME . '=' . $token;
}
$peer = $_SERVER['REMOTE_ADDR'] ?? '';
if (filter_var($peer, FILTER_VALIDATE_IP)) {
    $headers[] = 'X-Forwarded-For: ' . $peer;
}
if ($session) {
    $target = $_GET['target'] ?? '';
    if (!is_string($target) || strlen($target) > 100) fail_enquiry(400, 'Invalid enquiry page.');
    $path .= '?' . http_build_query(['target' => $target]);
}
if ($method === 'POST') {
    if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['https://brightwingstravel.com', 'https://www.brightwingstravel.com'], true)) {
        fail_enquiry(403, 'This request must come from the Bright Wings website.');
    }
    $body = file_get_contents('php://input', false, null, 0, 16385);
    if ($body === false || strlen($body) > 16384) fail_enquiry(400, 'Invalid enquiry request.');
    $headers[] = 'Content-Type: application/json';
}

if (!function_exists('curl_init')) fail_enquiry(503, 'The enquiry service is temporarily unavailable.');
$client = curl_init(API . $path);
if ($client === false) fail_enquiry(503, 'The enquiry service is temporarily unavailable.');
$setCookie = null;
$options = [
    CURLOPT_HTTPHEADER => $headers,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 45,
    CURLOPT_HEADERFUNCTION => static function ($client, string $line) use (&$setCookie): int {
        if (preg_match('/\ASet-Cookie:\s*' . COOKIE_NAME . '=(' . UUID . ')(?=;)/i', $line, $token)
            && preg_match('/;\s*Max-Age=([0-9]{1,8})(?=;|\s|$)/i', $line, $age)) {
            $setCookie = $token[1] . '; Max-Age=' . $age[1];
        }
        return strlen($line);
    },
];
if ($method === 'POST') {
    $options[CURLOPT_POST] = true;
    $options[CURLOPT_POSTFIELDS] = $body;
}
curl_setopt_array($client, $options);
$result = curl_exec($client);
$status = (int) curl_getinfo($client, CURLINFO_HTTP_CODE);
if ($result === false || $status < 200 || ($status >= 300 && $status < 400)) {
    fail_enquiry(502, 'The enquiry service is temporarily unavailable.');
}
if ($status === 200 && $setCookie !== null) {
    header('Set-Cookie: ' . COOKIE_NAME . '=' . $setCookie . '; Path=/public/tour-enquiries; Secure; HttpOnly; SameSite=Lax');
}
http_response_code($status);
echo $result;
