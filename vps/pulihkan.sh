#!/usr/bin/env bash
# Mengembalikan database dan berkas dari sebuah backup.
# Pemakaian: sudo bash pulihkan.sh data/backup/hinaitech-2027-01-01-020000.tar.gz
set -euo pipefail
FILE=$(realpath "${1:?Sebutkan berkas backupnya}")
cd "$(dirname "$0")"
set -a; . ./.env; set +a
TEMP=$(mktemp -d); trap 'rm -rf "$TEMP"' EXIT
tar -xzf "$FILE" -C "$TEMP"
[ -s "$TEMP/database.sql" ] || { echo "Ini bukan berkas backup yang benar."; exit 1; }
read -rp "Isi database sekarang akan diganti dengan $(basename "$FILE"). Ketik YA untuk lanjut: " JAWAB
[ "$JAWAB" = YA ] || exit 1

echo "Membuat backup keadaan sekarang dulu..."
curl -fsS -X POST -H "Authorization: Bearer $HIN_DATA_KEY" "http://127.0.0.1:$PORT/backup"; echo
# Satu transaksi: bila ada yang gagal, isi lama tetap utuh.
docker compose exec -T db psql -qX -U postgres -d hinaitech -v ON_ERROR_STOP=1 -1 < "$TEMP/database.sql" >/dev/null
# Skema dipasang ulang supaya backup lama tetap cocok dengan kode terbaru.
docker compose exec -T db psql -qX -U postgres -d hinaitech -v ON_ERROR_STOP=1 -1 < skema.sql
cp -a "$TEMP/files/." data/files/
chown -R 70:70 data
docker compose restart api
echo "Selesai. Tekan Perbarui di menu Sitemap dashboard supaya halaman publik ikut berubah."
