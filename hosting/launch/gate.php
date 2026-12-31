<?php
// Until the launch, .htaccess sends every page request here. The clock of the server decides: before the launch the answer is the countdown, after it the website.
// The first visit after the launch leaves the file `open` in this folder. From then on .htaccess never asks this script again.
// ?team=KEY lets the team see the website before the launch. ?rehearsal=KEY shows the countdown with 10 seconds, and then the website.
declare(strict_types=1);

ini_set('display_errors', '0');
['at' => $at, 'key' => $key, 'page' => $page] = require __DIR__ . '/settings.php';

$left = $at - microtime(true);
$open = $left <= 0 || is_file(__DIR__ . '/open');
if ($left <= 0) @touch(__DIR__ . '/open');
$path = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

if (!$open) {
    header('Cache-Control: no-store');
    $asked = fn(string $name) => is_string($_GET[$name] ?? null) && hash_equals($key, $_GET[$name]);
    $team = $asked('team');
    $rehearsal = $asked('rehearsal');
    if ($team || $rehearsal)
        setcookie('yaa_team', $key, ['expires' => $at, 'path' => '/', 'secure' => !empty($_SERVER['HTTPS']), 'httponly' => true, 'samesite' => 'Lax']);
    if ($team) {
        header('Location: /' . ltrim($path, '/'), true, 302);
        exit;
    }
    if ($rehearsal || !is_string($_COOKIE['yaa_team'] ?? null) || !hash_equals($key, $_COOKIE['yaa_team'])) {
        header('X-Launch: waiting');
        header('Content-Type: text/html; charset=utf-8');
        echo strtr($page, ['{{LEFT}}' => number_format($rehearsal ? 10 : $left, 2, '.', ''), '{{TEST}}' => $rehearsal ? 'true' : 'false']);
        exit;
    }
}

// The website, as .htaccess serves it: /demo is the file demo.html.
$name = preg_replace('/\.html$/', '', trim($path, '/'));
$file = dirname(__DIR__) . '/' . ($name === '' ? 'index' : $name) . '.html';
$found = preg_match('#^[a-z0-9/-]*$#', $name) && is_file($file);
if (!$found) http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
readfile($found ? $file : dirname(__DIR__) . '/404.html');
