#!/usr/bin/env bash
# Dijalankan setiap menit oleh systemd. Memasang HTTPS untuk domain klien yang
# ditambahkan di dashboard, dan melepas yang dihapus. Status dan notifikasinya
# ditulis kembali ke database.
set -uo pipefail
cd "$(dirname "$0")"
set -a; . ./.env; set +a
CONF_DIR=${CONF_DIR:-/etc/nginx/conf.d}
SQL() { docker compose exec -T db psql -qXAt -U postgres -d hinaitech -v ON_ERROR_STOP=1 "$@"; }
POLA='^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$'
IP_SAYA=${IP_VPS:-$(curl -4fsS -m 8 https://api.ipify.org 2>/dev/null || hostname -I | awk '{print $1}')}

catat() { # domain status pesan
  SQL -v d="$1" -v s="$2" -v m="$3" >/dev/null <<'Q'
with lama as (select status, site_id from site_domains where domain = :'d'),
baru as (update site_domains set status = :'s', message = :'m', checked_at = now(), tries = tries + 1 where domain = :'d' returning site_id)
insert into notifications (kind, title, body, link, site_id)
select 'domain', case when :'s' = 'aktif' then 'Domain ' || :'d' || ' sudah aktif' else 'Domain ' || :'d' || ' belum bisa dipasang' end, :'m', '/admin/situs/' || lama.site_id || '?tab=domain', lama.site_id
from lama where lama.status <> :'s' and :'s' in ('aktif','gagal');
Q
}

tulis_conf() { # berkas domain
  cat > "$1" <<NGINX
server {
    listen 80;
    server_name $2;
    client_max_body_size 1m;
    gzip on;
    gzip_proxied any;
    gzip_types text/css application/javascript application/json image/svg+xml;
    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_set_header Host \$host;
    }
}
NGINX
}

command -v nginx >/dev/null || exit 0

# Lepas konfigurasi domain yang sudah dihapus dari dashboard.
DAFTAR=$(SQL -c "select domain from site_domains" </dev/null) || exit 1
for f in "$CONF_DIR"/hinaitech-situs-*.conf; do
  [ -e "$f" ] || continue
  d=${f##*/hinaitech-situs-}; d=${d%.conf}
  grep -qxF "$d" <<<"$DAFTAR" || { rm -f "$f"; nginx -t 2>/dev/null && systemctl reload nginx; }
done

# Yang gagal dicoba lagi makin jarang supaya tidak kena batas Let's Encrypt.
SQL -c "select domain from site_domains where status <> 'aktif' and (checked_at is null or checked_at < now() - make_interval(mins => least(60, 1 + tries * 3))) order by created_at limit 5" </dev/null | while read -r d; do
  [[ $d =~ $POLA ]] || continue
  f="$CONF_DIR/hinaitech-situs-$d.conf"
  if grep -rlsE "server_name[^;]*[[:space:]]$(sed 's/\./\\./g' <<<"$d")[[:space:];]" /etc/nginx/ --include='*' 2>/dev/null | grep -qvF "$f"; then
    catat "$d" gagal "Alamat ini sudah dipakai situs lain di VPS."; continue
  fi
  tujuan=$(getent ahostsv4 "$d" | awk '{print $1}' | sort -u | tr '\n' ' ')
  if [ -z "$tujuan" ]; then catat "$d" menunggu "DNS belum ada. Buat record A menuju $IP_SAYA."; continue; fi
  if ! grep -qwF "$IP_SAYA" <<<"$tujuan"; then catat "$d" menunggu "DNS masih mengarah ke ${tujuan% }. Ubah menjadi $IP_SAYA."; continue; fi
  tulis_conf "$f" "$d"
  if ! nginx -t 2>/dev/null; then rm -f "$f"; catat "$d" gagal "Pengaturan web server ditolak."; continue; fi
  systemctl reload nginx
  if certbot --nginx -n --agree-tos --register-unsafely-without-email --redirect -d "$d" </dev/null >/tmp/hin-certbot.log 2>&1; then
    catat "$d" aktif "HTTPS terpasang."
  else
    rm -f "$f"; nginx -t 2>/dev/null && systemctl reload nginx
    catat "$d" gagal "Sertifikat belum terbit. Dicoba lagi otomatis."
  fi
done
