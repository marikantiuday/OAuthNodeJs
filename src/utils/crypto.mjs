// utils/crypto.mjs
import crypto from "crypto";

const ALGO = "aes-256-cbc";
const IV_LENGTH = 16;  // AES block size
const KEY = Buffer.from(process.env.ENCRYPTION_KEY, "utf8");  // must be 32 bytes

if (!process.env.ENCRYPTION_KEY || KEY.length !== 32) {
  throw new Error(
    "ENCRYPTION_KEY must be set in .env and be exactly 32 characters/bytes long"
  );
}

/**
 * Encrypts plain text using AES-256-CBC.
 * Returns result as hex strings in format iv:encryptedData
 * @param {string} plainText
 * @returns {string} encrypted string in format iv:encrypted
 */
export function encrypt(plainText) {
  // generate random IV
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGO, KEY, iv);
  const encrypted = Buffer.concat([
    cipher.update(plainText, "utf8"),
    cipher.final(),
  ]);
  // iv and encrypted are Buffers; convert to hex and join with colon
  return iv.toString("hex") + ":" + encrypted.toString("hex");
}

/**
 * Decrypts string produced by encrypt().
 * @param {string} encryptedText format iv:encryptedHex
 * @returns {string} decrypted plain text
 */
export function decrypt(encryptedText) {
  const parts = encryptedText.split(":");
  if (parts.length !== 2) {
    throw new Error("Invalid encrypted text format");
  }
  const iv = Buffer.from(parts[0], "hex");
  const encryptedData = Buffer.from(parts[1], "hex");
  const decipher = crypto.createDecipheriv(ALGO, KEY, iv);
  const decrypted = Buffer.concat([
    decipher.update(encryptedData),
    decipher.final(),
  ]);
  return decrypted.toString("utf8");
}
