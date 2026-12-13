'use strict';

/**
 * RFC 6238 TOTP (HMAC-SHA1, 6 digits, 30-second step) with RFC 4648 base32 secrets.
 * Compatible with Google Authenticator, Microsoft Authenticator, 1Password, Authy, etc.
 */
const crypto = require('crypto');

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const STEP_SECONDS = 30;
const DIGITS = 6;

function base32Encode(buf) {
  let bits = 0;
  let value = 0;
  let out = '';
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  return out;
}

function base32Decode(str) {
  const clean = String(str || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const bytes = [];
  for (const ch of clean) {
    value = (value << 5) | BASE32_ALPHABET.indexOf(ch);
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

function generateSecret() {
  return base32Encode(crypto.randomBytes(20));
}

function hotp(secretBuf, counter) {
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(counter));
  const hmac = crypto.createHmac('sha1', secretBuf).update(msg).digest();
  const offset = hmac[hmac.length - 1] & 0xf;
  const code = (hmac.readUInt32BE(offset) & 0x7fffffff) % 10 ** DIGITS;
  return String(code).padStart(DIGITS, '0');
}

function generateCode(secret, timeMs = Date.now()) {
  return hotp(base32Decode(secret), Math.floor(timeMs / 1000 / STEP_SECONDS));
}

/**
 * Verify a 6-digit code, allowing ±1 step of clock drift.
 * Returns the matched time-step counter (for replay protection) or null.
 */
function verifyCode(secret, code, timeMs = Date.now(), window = 1) {
  const clean = String(code || '').replace(/\s/g, '');
  if (!/^\d{6}$/.test(clean)) return null;
  const key = base32Decode(secret);
  const counter = Math.floor(timeMs / 1000 / STEP_SECONDS);
  for (let w = -window; w <= window; w++) {
    const expected = hotp(key, counter + w);
    if (crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(clean))) return counter + w;
  }
  return null;
}

function buildOtpAuthUri({ secret, accountName, issuer = 'HEA Link' }) {
  const label = encodeURIComponent(`${issuer}:${accountName}`);
  const params = new URLSearchParams({
    secret,
    issuer,
    algorithm: 'SHA1',
    digits: String(DIGITS),
    period: String(STEP_SECONDS)
  });
  return `otpauth://totp/${label}?${params.toString()}`;
}

/** Recovery codes are shown once in "xxxxx-xxxxx" form and stored only as SHA-256 hashes. */
function generateRecoveryCodes(count = 8) {
  const codes = [];
  for (let i = 0; i < count; i++) {
    const raw = crypto.randomBytes(5).toString('hex');
    codes.push(`${raw.slice(0, 5)}-${raw.slice(5)}`);
  }
  return codes;
}

function hashRecoveryCode(code) {
  const clean = String(code || '').toLowerCase().replace(/[^a-f0-9]/g, '');
  return crypto.createHash('sha256').update(`hea-recovery:${clean}`).digest('hex');
}

module.exports = {
  base32Encode,
  base32Decode,
  generateSecret,
  generateCode,
  verifyCode,
  buildOtpAuthUri,
  generateRecoveryCodes,
  hashRecoveryCode
};
