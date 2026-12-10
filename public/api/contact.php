<?php
/**
 * Asterdino contact form handler — for Hostinger shared hosting.
 *
 * Receives the project form (src/components/ui/ContactForm.astro, multipart/form-data),
 * validates it, and sends:
 *   1. a notification to the studio inbox, with any attachments and Reply-To set to the sender
 *   2. (optional) a short confirmation to the sender
 * Mail goes out through the Hostinger mailbox over authenticated SMTP (SSL, port 465), which
 * is far more deliverable than PHP's mail(). No Composer / PHPMailer needed.
 *
 * Fields: name, email, services[], budget, message, attachments[], and an optional
 * "website" honeypot.
 *
 * Config: copy server/contact-config.sample.php into the folder that holds public_html
 * (domains/asterdino.com), named `asterdino-mail-config.php`, and fill in the mailbox
 * password. The deploy never touches that folder and the web can't reach it.
 * (Fallback: api/config.php next to this file. It is blocked from the web by api/.htaccess
 * and protected from the deploy's --delete.)
 *
 * Responses: JSON for fetch requests ({ ok: true } / { ok: false, error, field? });
 * a redirect back to the referring page (?sent=1 / ?sent=0) for plain form posts.
 */

declare(strict_types=1);

// --- Limits (keep in step with `contact.form.attach` in src/data/home.ts) -------------
const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXT = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'key', 'txt', 'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'zip'];
const RATE_LIMIT = 5;          // submissions …
const RATE_WINDOW = 600;       // … per 10 minutes per IP

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function respond(bool $ok, string $error = '', ?string $field = null, int $status = 200): never
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($ok ? 200 : $status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode(['ok' => $ok, 'error' => $error, 'field' => $field]);
        exit;
    }
    // no-JS fallback: back to the page the form was on
    $back = '/';
    $ref = $_SERVER['HTTP_REFERER'] ?? '';
    if ($ref && parse_url($ref, PHP_URL_HOST) === ($_SERVER['HTTP_HOST'] ?? '')) {
        $back = strtok(parse_url($ref, PHP_URL_PATH) ?: '/', '?');
    }
    header('Location: ' . $back . '?sent=' . ($ok ? '1' : '0'), true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(false, 'Method not allowed.', null, 405);
}

// --- Config --------------------------------------------------------------------------
$config = null;
foreach ([dirname(__DIR__, 2) . '/asterdino-mail-config.php', __DIR__ . '/config.php'] as $file) {
    if (is_file($file)) {
        $config = require $file;
        break;
    }
}
if (!is_array($config) || empty($config['smtp_pass'])) {
    error_log('[contact] mail config missing');
    respond(false, 'The form is not configured yet. Please email us directly.', null, 500);
}

// --- Spam checks ---------------------------------------------------------------------
// Honeypot: bots fill every field. Pretend it worked.
if (trim((string)($_POST['website'] ?? '')) !== '') {
    respond(true);
}

// Simple per-IP rate limit, stored in the system temp folder.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/asterdino-contact-' . hash('sha256', $ip);
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string)file_get_contents($rateFile))),
        fn($t) => $t > time() - RATE_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT) {
    respond(false, 'Too many messages in a short time. Please try again in a few minutes.', null, 429);
}

// --- Validate ------------------------------------------------------------------------
/** One line of text: trimmed, control characters (incl. CR/LF) removed, length capped. */
function line(string $key, int $max): string
{
    $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)($_POST[$key] ?? '')) ?? '';
    return mb_substr(trim($v), 0, $max);
}

$name = line('name', 100);
$email = line('email', 160);
$budget = line('budget', 40);
$message = mb_substr(trim(str_replace("\r\n", "\n", (string)($_POST['message'] ?? ''))), 0, 5000);
$services = array_slice(array_map(
    fn($s) => mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$s) ?? ''), 0, 60),
    (array)($_POST['services'] ?? [])
), 0, 10);

if ($name === '') respond(false, 'Tell us what to call you.', 'name', 422);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) respond(false, 'We need a valid email to reply.', 'email', 422);
if (mb_strlen($message) < 2) respond(false, 'A sentence or two about the project is plenty.', 'message', 422);

// --- Attachments ---------------------------------------------------------------------
$attachments = [];
if (!empty($_FILES['attachments']) && is_array($_FILES['attachments']['name'])) {
    $f = $_FILES['attachments'];
    $total = 0;
    $count = 0;
    foreach ($f['name'] as $i => $original) {
        if ($f['error'][$i] === UPLOAD_ERR_NO_FILE) continue;
        if ($f['error'][$i] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'][$i])) {
            respond(false, 'One of the files could not be uploaded. Try a smaller file.', 'attachments', 422);
        }
        if (++$count > MAX_FILES) respond(false, 'Attach up to ' . MAX_FILES . ' files.', 'attachments', 422);
        $total += (int)$f['size'][$i];
        if ($total > MAX_TOTAL_BYTES) respond(false, 'Files must be 10 MB or less in total.', 'attachments', 422);

        $ext = strtolower(pathinfo((string)$original, PATHINFO_EXTENSION));
        if (!in_array($ext, ALLOWED_EXT, true)) {
            respond(false, 'That file type isn’t supported. Use PDF, Office, images or ZIP.', 'attachments', 422);
        }
        $safeName = preg_replace('/[^A-Za-z0-9._-]+/', '-', pathinfo((string)$original, PATHINFO_FILENAME)) ?: 'file';
        $mime = 'application/octet-stream';
        if (function_exists('finfo_open')) {
            $fi = finfo_open(FILEINFO_MIME_TYPE);
            $mime = finfo_file($fi, $f['tmp_name'][$i]) ?: $mime;
            finfo_close($fi);
        }
        $attachments[] = [
            'name' => substr($safeName, 0, 80) . '.' . $ext,
            'mime' => $mime,
            'data' => (string)file_get_contents($f['tmp_name'][$i]),
        ];
    }
}

// --- Compose -------------------------------------------------------------------------
$siteName = $config['site_name'] ?? 'Asterdino';
$rows = [
    'Name' => $name,
    'Email' => $email,
    'Services' => $services ? implode(', ', $services) : '—',
    'Budget' => $budget ?: '—',
];
$body = "New project enquiry from the website\n\n";
foreach ($rows as $k => $v) $body .= str_pad($k . ':', 20) . $v . "\n";
$body .= "\nMessage:\n" . $message . "\n";
if ($attachments) $body .= "\nAttachments: " . implode(', ', array_column($attachments, 'name')) . "\n";
$body .= "\n—\nSent " . gmdate('Y-m-d H:i') . " UTC from " . ($_SERVER['HTTP_REFERER'] ?? 'the website') . "\nIP: " . $ip . "\n";

$sent = smtp_send($config, [
    'to' => $config['to_email'],
    'reply_to' => [$email, $name],
    'subject' => "New enquiry: {$name}",
    'text' => $body,
    'attachments' => $attachments,
]);

if (!$sent) {
    respond(false, 'Your message couldn’t be sent just now. Please email us directly.', null, 502);
}

// record the hit only for successful sends
$hits[] = time();
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

if (!empty($config['send_confirmation'])) {
    $first = explode(' ', $name)[0];
    smtp_send($config, [
        'to' => $email,
        'reply_to' => [$config['to_email'], $siteName],
        'subject' => "Thanks, we’ve got your brief — {$siteName}",
        'text' => "Hi {$first},\n\nThanks for getting in touch. Your brief reached the {$siteName} team, and a real person will reply within one business day with next steps.\n\nFor reference, here’s what you sent:\n\n{$message}\n\n— The {$siteName} team\n",
    ]);
}

respond(true);

// =====================================================================================
// Minimal SMTP client (implicit TLS on 465, AUTH LOGIN). Returns true on success.
// =====================================================================================

function smtp_send(array $c, array $m): bool
{
    $host = $c['smtp_host'] ?? 'smtp.hostinger.com';
    $port = (int)($c['smtp_port'] ?? 465);
    $user = $c['smtp_user'];
    $from = $c['from_email'] ?? $user;
    $fromName = $c['from_name'] ?? 'Website';

    $errno = 0;
    $errstr = '';
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $s = @stream_socket_client("ssl://{$host}:{$port}", $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) {
        error_log("[contact] SMTP connect failed: {$errno} {$errstr}");
        return false;
    }
    stream_set_timeout($s, 20);

    $read = function () use ($s): string {
        $out = '';
        while (($line = fgets($s, 515)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break; // last line of a multi-line reply
        }
        return $out;
    };
    $cmd = function (string $line, array $expect) use ($s, $read): bool {
        if ($line !== '') fwrite($s, $line . "\r\n");
        $reply = $read();
        if (!in_array((int)substr($reply, 0, 3), $expect, true)) {
            error_log('[contact] SMTP unexpected reply to "' . (str_starts_with($line, 'AUTH') || strlen($line) > 60 ? '(hidden)' : $line) . '": ' . trim($reply));
            return false;
        }
        return true;
    };

    $domain = preg_replace('/[^A-Za-z0-9.-]/', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
    $ok = $cmd('', [220])
        && $cmd("EHLO {$domain}", [250])
        && $cmd('AUTH LOGIN', [334])
        && $cmd(base64_encode($user), [334])
        && $cmd(base64_encode($c['smtp_pass']), [235])
        && $cmd("MAIL FROM:<{$from}>", [250])
        && $cmd("RCPT TO:<{$m['to']}>", [250, 251])
        && $cmd('DATA', [354]);

    if ($ok) {
        $data = build_message($from, $fromName, $m);
        // dot-stuffing: lines starting with "." get a second one
        $data = preg_replace('/^\./m', '..', $data);
        fwrite($s, $data . "\r\n.\r\n");
        $ok = $cmd('', [250]);
    }
    $cmd('QUIT', [221]);
    fclose($s);
    return $ok;
}

function header_word(string $text): string
{
    return preg_match('/[^\x20-\x7E]/', $text) ? '=?UTF-8?B?' . base64_encode($text) . '?=' : $text;
}

function build_message(string $from, string $fromName, array $m): string
{
    $eol = "\r\n";
    $headers = [
        'Date: ' . date('r'),
        'From: ' . header_word($fromName) . " <{$from}>",
        "To: <{$m['to']}>",
        'Subject: ' . header_word($m['subject']),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . substr(strrchr($from, '@'), 1) . '>',
        'MIME-Version: 1.0',
    ];
    if (!empty($m['reply_to'])) {
        [$rEmail, $rName] = $m['reply_to'];
        $headers[] = 'Reply-To: ' . header_word($rName) . " <{$rEmail}>";
    }

    $text = chunk_split(base64_encode(str_replace("\n", $eol, $m['text'])), 76, $eol);

    if (empty($m['attachments'])) {
        $headers[] = 'Content-Type: text/plain; charset=UTF-8';
        $headers[] = 'Content-Transfer-Encoding: base64';
        return implode($eol, $headers) . $eol . $eol . $text;
    }

    $b = 'b_' . bin2hex(random_bytes(10));
    $headers[] = "Content-Type: multipart/mixed; boundary=\"{$b}\"";
    $out = implode($eol, $headers) . $eol . $eol;
    $out .= "--{$b}{$eol}Content-Type: text/plain; charset=UTF-8{$eol}Content-Transfer-Encoding: base64{$eol}{$eol}{$text}";
    foreach ($m['attachments'] as $a) {
        $out .= "--{$b}{$eol}"
            . "Content-Type: {$a['mime']}; name=\"{$a['name']}\"{$eol}"
            . "Content-Disposition: attachment; filename=\"{$a['name']}\"{$eol}"
            . "Content-Transfer-Encoding: base64{$eol}{$eol}"
            . chunk_split(base64_encode($a['data']), 76, $eol);
    }
    return $out . "--{$b}--";
}
