<?php
/**
 * Mail settings for public/api/contact.php — SAMPLE. Do not put the real password in git.
 *
 * On Hostinger:
 *   1. hPanel → Emails → create the mailbox (e.g. hello@asterdino.com) and note its password.
 *   2. Upload a copy of this file to the folder that CONTAINS public_html, not inside it
 *      (domains/asterdino.com), named `asterdino-mail-config.php`. The deploy never
 *      touches that folder, and the web can't reach it.
 *   3. Fill in smtp_pass (and adjust the addresses). Done: the form now sends.
 *
 * Hostinger SMTP: smtp.hostinger.com, port 465 (SSL). The From address must be the
 * mailbox you log in with, or Hostinger rejects the message.
 */
return [
    'site_name' => 'Asterdino',

    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,
    'smtp_user' => 'hello@asterdino.com',
    'smtp_pass' => '',               // ← the mailbox password

    'from_email' => 'hello@asterdino.com',
    'from_name' => 'Asterdino Website',
    'to_email' => 'hello@asterdino.com', // where enquiries land

    // Also send the visitor a short "we got your message" email
    'send_confirmation' => true,
];
