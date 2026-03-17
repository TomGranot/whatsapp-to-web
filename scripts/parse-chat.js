#!/usr/bin/env node
/**
 * Generic WhatsApp chat parser
 *
 * Parses any WhatsApp chat export into structured JSON.
 * No topic categorization — just clean, structured messages.
 *
 * Usage: node scripts/parse-chat.js
 * Input:  raw/*.txt (first .txt file found)
 * Output: parsed/messages.json
 */

const fs = require('fs');
const path = require('path');

const RAW_DIR = path.join(__dirname, '..', 'raw');
const OUTPUT = path.join(__dirname, '..', 'parsed', 'messages.json');

// Find the chat export file
const txtFiles = fs.readdirSync(RAW_DIR).filter((f) => f.endsWith('.txt'));
if (txtFiles.length === 0) {
  console.error('Error: No .txt file found in raw/ directory.');
  console.error('Export your WhatsApp chat and drop the .txt file into raw/');
  process.exit(1);
}
const INPUT = path.join(RAW_DIR, txtFiles[0]);
console.log(`Reading ${txtFiles[0]}...`);

// WhatsApp message formats:
// [DD/MM/YYYY, HH:MM:SS] Sender: Message
// [M/D/YY, H:MM:SS AM/PM] Sender: Message
const MSG_REGEX_24H = /^\[(\d{1,2}\/\d{1,2}\/\d{2,4}), (\d{1,2}:\d{2}:\d{2})\] ([^:]+): (.+)$/;
const MSG_REGEX_12H = /^\[(\d{1,2}\/\d{1,2}\/\d{2,4}), (\d{1,2}:\d{2}:\d{2}\s*[AP]M)\] ([^:]+): (.+)$/i;

// System message patterns to filter out
const SYSTEM_PATTERNS = [
  'joined using this group',
  'changed the group',
  'changed the subject',
  'changed this group',
  'Group created',
  'added',
  'removed',
  'left',
  'end-to-end encrypted',
  'Messages to this group',
  '<Media omitted>',
  'message was deleted',
  'You were added',
  'security code changed',
  'disappeared',
];

// ── Parse ────────────────────────────────────────────────────────────
const raw = fs.readFileSync(INPUT, 'utf-8').replace(/\r\n/g, '\n');
const lines = raw.split('\n');

const messages = [];
let current = null;

for (const line of lines) {
  // Try both timestamp formats
  const match = line.match(MSG_REGEX_24H) || line.match(MSG_REGEX_12H);
  if (match) {
    if (current) messages.push(current);
    current = {
      date: match[1],
      time: match[2],
      sender: match[3].trim(),
      text: match[4],
    };
  } else if (current && line.trim()) {
    // Multi-line message continuation
    current.text += '\n' + line.trim();
  }
}
if (current) messages.push(current);

// ── Filter system messages ───────────────────────────────────────────
const userMessages = messages.filter((msg) => {
  if (msg.sender.startsWith('~')) return false;
  const combined = msg.sender + ': ' + msg.text;
  return !SYSTEM_PATTERNS.some((p) => combined.includes(p));
});

if (userMessages.length === 0) {
  console.error('Error: No user messages found after filtering.');
  console.error('Check the chat export format and try again.');
  process.exit(1);
}

// ── Extract participants ─────────────────────────────────────────────
const participantSet = new Set(userMessages.map((m) => m.sender));
const participants = [...participantSet];

// ── Date range ───────────────────────────────────────────────────────
const firstDate = userMessages[0].date;
const lastDate = userMessages[userMessages.length - 1].date;

// ── Build output ─────────────────────────────────────────────────────
const output = {
  participants,
  messageCount: userMessages.length,
  dateRange: { from: firstDate, to: lastDate },
  messages: userMessages.map((m, i) => ({
    index: i,
    date: m.date,
    time: m.time,
    sender: m.sender,
    text: m.text,
  })),
};

// ── Write output ─────────────────────────────────────────────────────
const outDir = path.dirname(OUTPUT);
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(OUTPUT, JSON.stringify(output, null, 2));

console.log(`\nParsed ${output.messageCount} messages from ${participants.length} participants`);
console.log(`Date range: ${firstDate} to ${lastDate}`);
console.log(`Participants: ${participants.join(', ')}`);
console.log(`\nOutput: parsed/messages.json`);
