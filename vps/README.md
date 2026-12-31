# Database dan website klien hinaitech.com

Berjalan di VPS sendiri: PostgreSQL, berkas unggahan, dan backup harian. Situsnya tetap di Vercel.
Databasenya tidak terbuka ke internet; yang bisa dicapai hanya gerbang HTTPS dengan kunci.

Pasang atau perbarui (di VPS): `git pull && sudo bash pasang.sh`

| Keperluan | Caranya |
| --- | --- |
| Unduh backup | Dashboard > Database dan backup, atau salin dari `data/backup/` |
| Pulihkan backup | `sudo bash pulihkan.sh data/backup/NAMA.tar.gz` |
| Lupa kata sandi / admin baru | `sudo bash admin.sh` |
| Melihat isi database | `sudo docker compose exec db psql -U postgres hinaitech` |
| Memeriksa masalah | `sudo docker compose ps` dan `sudo docker compose logs --tail 50` |

## Website klien

Website yang dibuat di dashboard disimpan di `data/situs/` dan tampil di `https://situs.hinaitech.com/NAMA/`.
DNS yang dibutuhkan sekali saja: record A `situs` ke IP VPS ini (Cloudflare: DNS only), lalu jalankan `pasang.sh`.

Domain klien ditambahkan dari dashboard. `domain.sh` berjalan setiap menit (`hinaitech-domain.timer`): memeriksa DNS, memasang HTTPS, lalu menulis hasilnya ke dashboard dan notifikasi.
Memeriksa masalahnya: `sudo journalctl -u hinaitech-domain -n 50` dan `/tmp/hin-certbot.log`.

Rahasia tersimpan di `.env` di folder ini. Jangan masukkan ke GitHub.
Pindah VPS: jalankan `pasang.sh` di VPS baru, lalu `pulihkan.sh` dengan backup terakhir. Ganti `HIN_DATA_KEY` di Vercel dengan kunci yang baru.
