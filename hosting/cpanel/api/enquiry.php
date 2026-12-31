<?php
// The forms on a host without Node.js. It does what app/api/enquiry/route.node.ts, lib/mail.ts and lib/mailLayout.ts do, so change them together.
// The host’s own mail program sends the messages, which is why no password is needed. The words come from words.php.
declare(strict_types=1);

const WINDOW_S = 600;
const LIMIT = 5;
const CONFIRM_AGAIN_S = 3600;
const LOGO_ID = 'logo@yaa-erp';

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function answer(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function length(string $text): int
{
    return (int) preg_match_all('/./us', $text);
}

/** Counts uses of a key in a time, in a file, because PHP forgets everything between two visits. Returns how many there were, this one included. */
function uses(string $key, int $seconds, bool $undo = false): int
{
    $folder = sys_get_temp_dir() . '/yaa-erp-forms';
    if (!is_dir($folder)) @mkdir($folder, 0700);
    $file = @fopen($folder . '/' . hash('sha256', $key), 'c+');
    if (!$file) return 1;
    flock($file, LOCK_EX);
    $now = time();
    $times = array_filter(explode(',', (string) stream_get_contents($file)), fn($t) => $t !== '' && $now - (int) $t < $seconds);
    if ($undo) array_pop($times);
    else $times[] = $now;
    ftruncate($file, 0);
    rewind($file);
    fwrite($file, implode(',', $times));
    fclose($file);
    return count($times);
}

// ---------- the look of the emails ----------
const FONT = 'font-family:Arial,Helvetica,sans-serif';

function safe(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}

function heading(string $text, int $level = 1): string
{
    global $c;
    [$margin, $size] = $level === 1 ? ['0 0 12px', 26] : ['28px 0 8px', 18];
    return "<h$level style=\"margin:$margin;" . FONT . ";font-size:{$size}px;line-height:1.25;color:{$c['ink']}\">" . safe($text) . "</h$level>";
}

function paragraph(string $text): string
{
    global $c;
    return '<p style="margin:0 0 16px;' . FONT . ";font-size:16px;line-height:1.6;color:{$c['text']}\">" . safe($text) . '</p>';
}

function facts(array $rows): string
{
    global $c;
    $cell = "padding:10px 16px 10px 0;border-top:1px solid {$c['lineCool']};" . FONT . ";font-size:16px;line-height:1.5;color:{$c['text']};vertical-align:top;text-align:left";
    $html = '';
    foreach ($rows as [$name, $value])
        $html .= "<tr><td width=\"34%\" style=\"$cell;font-weight:bold\">" . safe($name) . "</td><td style=\"$cell;padding-right:0;word-break:break-word\">" . str_replace("\n", '<br>', safe($value)) . '</td></tr>';
    return "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"border-collapse:collapse;border-bottom:1px solid {$c['lineCool']}\">$html</table>";
}

function steps(array $texts): string
{
    global $c;
    $html = '';
    foreach ($texts as $i => $text)
        $html .= "<tr><td style=\"padding:6px 12px 6px 0;vertical-align:top\"><div style=\"width:28px;height:28px;border-radius:4px;background:{$c['gold']};" . FONT . ";font-size:15px;font-weight:bold;line-height:28px;text-align:center;color:{$c['ink']}\">" . ($i + 1) . '</div></td><td style="padding:8px 0;' . FONT . ";font-size:16px;line-height:1.5;color:{$c['text']}\">" . safe($text) . '</td></tr>';
    return "<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" style=\"margin:0 0 20px\">$html</table>";
}

function button(string $text, string $href): string
{
    global $c;
    return "<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" style=\"margin:24px 0 0\"><tr><td bgcolor=\"{$c['ink']}\" style=\"border-radius:4px\"><a href=\"" . safe($href) . '" style="display:inline-block;padding:13px 22px;' . FONT . ';font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none">' . safe($text) . '</a></td></tr></table>';
}

function page(string $preview, string $body, string $note): string
{
    global $c, $site;
    $font = FONT;
    $logo = LOGO_ID;
    $host = preg_replace('#^https?://#', '', $site['url']);
    $preview = safe($preview);
    $note = safe($note);
    return <<<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
</head>
<body style="margin:0;padding:0;background:{$c['page']}">
<div style="display:none;max-height:0;overflow:hidden">$preview</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="{$c['page']}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td bgcolor="#ffffff" style="padding:20px 28px;border-bottom:4px solid {$c['gold']}"><img src="cid:$logo" width="185" height="48" alt="{$site['name']}" style="display:block;border:0;$font;font-size:24px;font-weight:bold;color:{$c['ink']}"></td></tr>
<tr><td bgcolor="#ffffff" style="padding:32px 28px">$body</td></tr>
<tr><td bgcolor="{$c['inkDark']}" style="padding:22px 28px;$font;font-size:14px;line-height:1.6;color:{$c['inkSoft']}">
<strong style="color:#ffffff">Plan. Manage. <span style="color:{$c['gold']}">Grow.</span></strong><br>
<a href="mailto:{$site['email']}" style="color:#ffffff">{$site['email']}</a> &nbsp; <a href="{$site['url']}" style="color:#ffffff">$host</a><br><br>
$note</td></tr>
</table></td></tr></table>
</body>
</html>
HTML;
}

// ---------- sending ----------
/** Text for a header line. Line breaks go, so nobody can add headers of their own. Other letters than English ones are encoded, a few at a time, because a line has a longest length. */
function forHeader(string $text): string
{
    $text = trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $text));
    if (!preg_match('/[^\x20-\x7E]/', $text)) return $text;
    preg_match_all('/.{1,10}/us', $text, $parts);
    return implode("\r\n ", array_map(fn($p) => '=?UTF-8?B?' . base64_encode($p) . '?=', $parts[0]));
}

function person(string $name, string $address): string
{
    $name = forHeader($name);
    if (strpos($name, '=?') !== 0) $name = '"' . addcslashes($name, '"\\') . '"';
    return "$name <$address>";
}

function post(string $from, string $to, array $reply, string $subject, string $text, string $html, array $more = []): bool
{
    global $site;
    // PHP 8 ends the lines of the headers with CRLF, and older versions with what the system uses. The body does the same.
    $n = PHP_VERSION_ID >= 80000 ? "\r\n" : PHP_EOL;
    $part = fn(string $type, string $content, string $extra = '') => "Content-Type: $type{$n}Content-Transfer-Encoding: base64$extra$n$n" . chunk_split(base64_encode($content), 76, $n);
    $outer = 'yaa-' . bin2hex(random_bytes(12));
    $inner = 'yaa-' . bin2hex(random_bytes(12));
    $body = "--$outer{$n}Content-Type: multipart/alternative; boundary=\"$inner\"$n$n"
        . "--$inner$n" . $part('text/plain; charset=utf-8', $text)
        . "--$inner$n" . $part('text/html; charset=utf-8', $html) . "--$inner--$n";
    $logo = @file_get_contents(__DIR__ . '/../logo-full.png');
    if ($logo) $body .= "--$outer$n" . $part('image/png; name="yaa-erp.png"', $logo, "{$n}Content-ID: <" . LOGO_ID . ">{$n}Content-Disposition: inline; filename=\"yaa-erp.png\"");
    $body .= "--$outer--$n";
    $headers = [
        'From' => person($from, $site['email']),
        'MIME-Version' => '1.0',
        'Content-Type' => "multipart/related; boundary=\"$outer\"",
    ] + $more;
    if ($reply) $headers['Reply-To'] = person($reply[0], $reply[1]);
    return mail($to, forHeader($subject), $body, $headers, '-f' . $site['email']);
}

// ---------- the request ----------
$words = require __DIR__ . '/words.php';
$c = $words['color'];
$site = $words['site'];

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    answer(405, ['error' => 'post_only']);
}
$in = json_decode((string) file_get_contents('php://input', false, null, 0, 40000), true);
if (!is_array($in)) answer(400, ['error' => 'invalid']);
if (!empty($in['website'])) answer(200, ['ok' => true]); // hidden field filled in: a bot

$v = [];
foreach (['form', 'name', 'phone', 'email', 'business', 'message'] as $key) {
    if (!is_string($in[$key] ?? null) || !preg_match('//u', $in[$key])) answer(400, ['error' => 'invalid']);
    $v[$key] = in_array($key, ['name', 'business', 'message'], true) ? trim($in[$key]) : $in[$key];
}
['form' => $form, 'name' => $name, 'phone' => $phone, 'email' => $email, 'business' => $business, 'message' => $message] = $v;
$topics = $in['topics'] ?? [];
$confirms = $form === 'demo' || $form === 'trial';
$fine = isset($words['subject'][$form])
    && length($name) >= 2 && length($name) <= 100
    && preg_match('/^[0-9]{10}$/D', $phone)
    && ($email === '' ? !$confirms : strlen($email) <= 254 && filter_var($email, FILTER_VALIDATE_EMAIL) && !preg_match('/[\s"<>,;]/', $email))
    && length($business) <= 150 && length($message) <= 2000
    && is_array($topics) && count($topics) <= 12;
foreach (is_array($topics) ? $topics : [] as $topic) $fine = $fine && is_string($topic) && preg_match('//u', $topic) && length($topic) <= 60;
if (!$fine) answer(400, ['error' => 'invalid']);
if (uses('ip ' . ($_SERVER['REMOTE_ADDR'] ?? ''), WINDOW_S) > LIMIT) answer(429, ['error' => 'too_many']);

$spaced = '+91 ' . substr($phone, 0, 5) . ' ' . substr($phone, 5);

// ---------- to the team ----------
$todo = $words['todo'][$form];
if ($email === '') $todo = str_replace('Answer by phone', 'They left only a phone number, so call them', (string) preg_replace('/, or reply.*/s', '.', $todo));
$received = new DateTime('now', new DateTimeZone('Asia/Kolkata'));
$rows = array_values(array_filter([
    ['Name', $name],
    ['Phone', $spaced],
    ['Email', $email],
    ['Business', $business],
    [$words['chosen'][$form], implode("\n", $topics)],
    ['Message', $message],
    ['Received', $received->format('j M Y, g:i a')],
], fn($row) => $row[1] !== ''));
$subject = $words['subject'][$form];
$lines = array_map(fn($row) => $row[0] . ': ' . ($row[0] === 'Message' ? $row[1] : str_replace("\n", ', ', $row[1])), $rows);
$sent = post(
    "{$site['name']} website",
    $site['email'],
    $email === '' ? [] : [$name, $email],
    "$subject from $name" . ($business === '' ? '' : ", $business"),
    "$todo\n\n" . implode("\n", $lines),
    page(
        $todo,
        heading($subject) . paragraph($todo) . facts($rows) . button("Call $spaced", "tel:+91$phone"),
        "Sent from the {$site['name']} website." . ($email === '' ? '' : ' Reply to this email, and it goes to the visitor.')
    )
);
if (!$sent) {
    error_log('Enquiry delivery failed: the mail program refused the message.');
    answer(502, ['error' => 'delivery_failed']);
}
if (!$confirms) answer(200, ['ok' => true, 'confirmed' => false]);

// ---------- to the visitor ----------
// One an hour, so that nobody can fill a stranger’s mailbox.
$key = 'mail ' . strtolower($email);
if (uses($key, CONFIRM_AGAIN_S) > 1) answer(200, ['ok' => true, 'confirmed' => false]);

$say = $words['confirm'][$form];
// Anyone can type any address into the form, so only a name that looks like one is repeated, and only topics that are on the page.
$hello = preg_match('/^[\p{L}\p{M}][\p{L}\p{M} .\'’-]{1,59}$/uD', $name) ? 'Thank you, ' . preg_replace('/\.(?=\S)/u', '. ', $name) : 'Thank you';
$first = "{$say['lead']} We’ll call you on $spaced {$say['call']}";
$plan = [];
foreach ($words['topics'] as $t) if (in_array($t['name'], $topics, true)) $plan[] = [$t['name'], "Have ready: {$t['bring']}"];
$change = 'If the number is wrong, or you want to add something, reply to this email.';
$why = "You received this because someone entered this address on the {$site['name']} website. If it wasn’t you, you can ignore it.";
$next = [];
foreach ($say['next'] as $i => $step) $next[] = ($i + 1) . ". $step";
$text = array_filter([
    "$hello.",
    $first,
    $plan ? "{$say['list']}\n" . implode("\n", array_map(fn($p) => "- $p[0]. $p[1]", $plan)) : '',
    "What happens next\n" . implode("\n", $next),
    $change,
    "{$site['name']}\n{$site['email']}\n{$site['url']}",
    $why,
]);
$confirmed = post(
    $site['name'],
    $email,
    [$site['name'], $site['email']],
    $say['subject'],
    implode("\n\n", $text),
    page(
        $first,
        heading("$hello.") . paragraph($first) . ($plan ? heading($say['list'], 2) . facts($plan) : '')
            . heading('What happens next', 2) . steps($say['next']) . paragraph($change)
            . button('Questions to ask us', "{$site['url']}/buying-guide"),
        $why
    ),
    ['Auto-Submitted' => 'auto-replied', 'X-Auto-Response-Suppress' => 'All']
);
if (!$confirmed) {
    uses($key, CONFIRM_AGAIN_S, true);
    error_log('Confirmation not sent: the mail program refused the message.');
}
answer(200, ['ok' => true, 'confirmed' => $confirmed]);
