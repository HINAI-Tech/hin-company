#!/usr/bin/env bash
# Membuat admin, atau mengganti kata sandi bila emailnya sudah ada.
set -euo pipefail
cd "$(dirname "$0")"
read -rp "Email admin: " EMAIL
EMAIL=$(echo "$EMAIL" | tr '[:upper:]' '[:lower:]' | tr -d '[:space:]')
[[ $EMAIL =~ ^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]+$ ]] || { echo "Email tidak benar."; exit 1; }
read -rsp "Kata sandi (minimal 10 karakter, tidak terlihat saat diketik): " SANDI; echo
[ ${#SANDI} -ge 10 ] || { echo "Kata sandi terlalu pendek."; exit 1; }
read -rsp "Ulangi kata sandi: " LAGI; echo
[ "$SANDI" = "$LAGI" ] || { echo "Kata sandi tidak sama."; exit 1; }

HASH=$(printf %s "$SANDI" | docker compose exec -T gerbang node -e '
const { scryptSync, randomBytes } = require("node:crypto")
const salt = randomBytes(16)
console.log("scrypt:" + salt.toString("hex") + ":" + scryptSync(require("node:fs").readFileSync(0), salt, 64, { N: 32768, r: 8, p: 1, maxmem: 67108864 }).toString("hex"))')
docker compose exec -T db psql -qX -U postgres -d hinaitech -v ON_ERROR_STOP=1 -v email="$EMAIL" -v hash="$HASH" <<'SQL'
insert into cms_admins (email, name, role, password_hash) values (:'email', 'Admin HINAI Tech', 'admin', :'hash')
on conflict (email) do update set password_hash = excluded.password_hash, role = 'admin', active = true;
delete from cms_sessions where user_id = (select user_id from cms_admins where email = :'email');
SQL
echo "Admin $EMAIL siap. Masuk di hinaitech.com/admin/masuk"
