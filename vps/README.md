# Database hinaitech.com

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

Rahasia tersimpan di `.env` di folder ini. Jangan masukkan ke GitHub.
Pindah VPS: jalankan `pasang.sh` di VPS baru, lalu `pulihkan.sh` dengan backup terakhir. Ganti `HIN_DATA_KEY` di Vercel dengan kunci yang baru.
