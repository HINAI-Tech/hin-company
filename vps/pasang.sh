#!/usr/bin/env bash
# Memasang atau memperbarui database hinaitech.com di VPS. Aman dijalankan ulang.
set -euo pipefail
cd "$(dirname "$0")"
[ "$(id -u)" = 0 ] || { echo "Jalankan dengan: sudo bash pasang.sh"; exit 1; }
docker compose version >/dev/null 2>&1 || { echo "Docker belum ada. Pasang dulu: curl -fsSL https://get.docker.com | sh"; exit 1; }

if [ ! -f .env ]; then
  read -rp "Alamat untuk database [data.hinaitech.com]: " DOMAIN
  DOMAIN=${DOMAIN:-data.hinaitech.com}
  [[ $DOMAIN =~ ^[A-Za-z0-9.-]+$ ]] || { echo "Alamat tidak benar."; exit 1; }
  PORT=8787
  while ss -ltn | grep -q ":$PORT "; do PORT=$((PORT + 1)); done
  umask 077
  cat > .env <<ENV
DOMAIN=$DOMAIN
PORT=$PORT
DB_PASSWORD=$(openssl rand -hex 24)
API_PASSWORD=$(openssl rand -hex 24)
HIN_DATA_KEY=$(openssl rand -hex 32)
SIMPAN_BACKUP=14
ENV
  umask 022
fi
set -a; . ./.env; set +a

mkdir -p data/files data/backup
chown -R 70:70 data   # pengguna "postgres" di dalam image
chmod 700 data

echo "== Menyalakan database"
docker compose up -d --build --wait db
docker compose exec -T db psql -qX -U postgres -d hinaitech -v ON_ERROR_STOP=1 -1 < skema.sql
docker compose exec -T db psql -qX -U postgres -d hinaitech -v ON_ERROR_STOP=1 <<SQL
do \$\$ begin
  if not exists (select from pg_roles where rolname = 'hin_gerbang') then create role hin_gerbang login noinherit; end if;
end \$\$;
alter role hin_gerbang password '$API_PASSWORD';
grant cms_app to hin_gerbang;
SQL
docker compose up -d --build api gerbang

for _ in $(seq 30); do curl -fs "http://127.0.0.1:$PORT/sehat" >/dev/null && break; sleep 1; done
SIAP=
for _ in $(seq 30); do curl -fs -H "Authorization: Bearer $HIN_DATA_KEY" "http://127.0.0.1:$PORT/rest/cms_categories?select=slug&limit=1" >/dev/null && { SIAP=1; break; }; sleep 1; done
[ -n "$SIAP" ] || { echo "Database belum menjawab. Lihat: docker compose logs --tail 30"; exit 1; }
echo "Database siap."

if [ "$(docker compose exec -T db psql -qXAt -U postgres -d hinaitech -c "select count(*) from cms_admins" </dev/null)" = 0 ]; then
  echo "== Membuat akun admin pertama"
  bash ./admin.sh
fi

echo "== Menyiapkan HTTPS untuk $DOMAIN"
if systemctl is-active --quiet nginx 2>/dev/null; then
  CONF=/etc/nginx/conf.d/hinaitech-data.conf
  if [ ! -f $CONF ]; then
    cat > $CONF <<NGINX
server {
    listen 80;
    server_name $DOMAIN;
    client_max_body_size 30m;
    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_set_header Host \$host;
        proxy_read_timeout 120s;
        proxy_request_buffering off;
    }
}
NGINX
    if ! nginx -t; then mv $CONF ./nginx-gagal.conf; echo "Pengaturan Nginx ditolak dan sudah saya batalkan. Situs lain tidak terganggu."; exit 1; fi
    systemctl reload nginx
  fi
  if ! grep -q "ssl_certificate" $CONF; then
    command -v certbot >/dev/null || { apt-get update -q && apt-get install -yq certbot python3-certbot-nginx; }
    certbot --nginx -d "$DOMAIN" || echo "Sertifikat belum terbit. Pastikan DNS $DOMAIN sudah mengarah ke VPS ini, lalu jalankan ulang: sudo bash pasang.sh"
  fi
elif [ -n "$(docker compose ps -q caddy 2>/dev/null)" ] || ! ss -ltn | grep -qE ":(80|443) "; then
  docker compose --profile caddy up -d caddy
else
  echo "Port 80/443 sudah dipakai program lain:"
  ss -ltnp | grep -E ":(80|443) " || true
  docker ps --format '{{.Names}}  {{.Image}}  {{.Ports}}' | grep -E ":(80|443)->" || true
  echo "Arahkan $DOMAIN dari web server itu ke 127.0.0.1:$PORT (kirim keluaran ini bila butuh bantuan)."
fi

for _ in $(seq 20); do curl -fs "https://$DOMAIN/sehat" >/dev/null 2>&1 && { echo "https://$DOMAIN sudah bisa dibuka."; break; }; sleep 2; done

cat <<INFO

== Isi dua baris ini di Vercel > Settings > Environment Variables
HIN_DATA_URL=https://$DOMAIN
HIN_DATA_KEY=$HIN_DATA_KEY

Kunci itu membuka seluruh database. Jangan dikirim ke siapa pun.
INFO
