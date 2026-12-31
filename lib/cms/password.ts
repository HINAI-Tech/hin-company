import "server-only"

import { randomBytes, scrypt, timingSafeEqual } from "node:crypto"

// Harus sama dengan vps/admin.sh.
const derive = (password: string, salt: Buffer) => new Promise<Buffer>((resolve, reject) => scrypt(password, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, hash) => (error ? reject(error) : resolve(hash))))

export async function hashPassword(password: string) {
  const salt = randomBytes(16)
  return `scrypt:${salt.toString("hex")}:${(await derive(password, salt)).toString("hex")}`
}

export async function checkPassword(password: string, stored: string | undefined) {
  // Akun yang tidak ada tetap dihitung, supaya lamanya jawaban tidak membocorkan email mana yang terdaftar.
  const [, salt, hash] = (stored ?? `scrypt:${"0".repeat(32)}:${"0".repeat(128)}`).split(":")
  const same = timingSafeEqual(await derive(password, Buffer.from(salt, "hex")), Buffer.from(hash, "hex"))
  return Boolean(stored) && same
}
