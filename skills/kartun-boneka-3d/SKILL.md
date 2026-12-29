---
name: kartun-boneka-3d
description: Bikin kartun pendek vertikal bergaya boneka kotak 3D (seperti "Capit Hoki" di pasar rakyat) yang mengikuti voice over user, lengkap dengan lip sync, ekspresi, teks, musik, dan efek. Dipakai kalau user minta video kartun 3D boneka kotak, lanjutan Capit Hoki, atau cerita baru dengan gaya itu.
---

# Kartun boneka kotak 3D + voice over

Hasil: MP4 1080x1920 30 fps. Engine WebGL2 buatan sendiri (tanpa three.js), dirender dengan Chrome headless + ffmpeg. Semua kode ada di `kit/`. Kode itu adalah episode "Capit Hoki Bagian 1", jadi pakai sebagai pola.

## Selera user
- Bahasa Indonesia gaul. Karakter orisinal, bentuk boneka kotak gempal (kepala besar, rambut balok, tangan bulat, sepatu tebal).
- Gerakan cepat dan membal, tidak kaku, tidak slowmo. Latar luas dan ramai.
- Ekspresi sangat hidup (mata bintang/melotot/nangis, tanda ! ?, keringat). Yang ngobrol saling berhadapan, sedikit serong supaya muka kelihatan.
- Tidak boleh ada benda yang muncul atau hilang tiba-tiba. Benda penting cuma satu dan posisinya bersambung (lihat `pinkDoll`).

## Alur
1. Tulis naskah bernomor, kasih juga versi polos (tanpa nama tokoh) di blok kode supaya gampang disalin. User merekam sendiri (misalnya ElevenLabs), satu file, jeda sekitar 0,5 detik antarbaris. Belum ada suara: isi `timing.js` dengan perkiraan waktu dan kirim pratinjau.
2. Salin `kit/*` ke folder kerja. Suara user disimpan sebagai `vo.mp3`. Naskah ada di `SCRIPT` dalam `story.js`.
3. `python3 -I align.py` memetakan baris ke jeda diam, hasilnya `seg.json`. Tidak ada pengenal suara, jadi baca tabelnya: durasi yang jauh dari "exp" berarti geser. Coba bobot lain (`align.py 1 8`) dan koreksi manual.
4. Atur `ADD` di `build_vo.py` (jeda tambahan untuk adegan aksi, suara tidak diubah), lalu `python3 -I build_vo.py` untuk membuat `timing.js` dan `vo.npy`.
5. Cek stills: pakai `bash sheet.sh "1,3,5.8" 3 1` (detik, kolom, baris), lalu lihat `sheet.jpg`. Cek tiap shot dan tiap serah-terima benda dengan jarak 0,2 detik.
6. `node render.js st 0` (menulis `ev.json`), sesuaikan cue di `audio.py`, lalu `python3 -I audio.py` (suara + musik -11 dB + SFX -6 dB).
7. Render penuh dua shard: `nohup node render.js fr all 0 2 &` dan `... 1 2 &`. Sekitar 1-1,5 detik per frame gabungan; frame yang sudah ada dilewati, jadi aman dilanjut.
8. Encode di bawah 30 MiB:
   `ffmpeg -framerate 30 -i fr/f%05d.jpg -i mix.wav -c:v libx264 -crf 21 -maxrate 2600k -bufsize 5200k -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5,alimiter=limit=0.89" -c:a aac -b:a 160k -shortest out.mp4`
9. Kirim, sebut jujur bahwa pembagian baris suara ditebak dari jeda.

## Isi kit
- `gl.js`: renderer (toon, bayangan, outline). `char.js`: karakter, wajah, IK lengan dan kaki (`CAST`).
- `scene.js`: dunia pasar rakyat, mesin capit, fungsi `box/sign/doll`.
- `story.js`: naskah, pose per tokoh (`K`), lawan bicara (`TO`), posisi jalan (`PATH`), kamera (`SH`), efek ekspresi (`EMO`).
- `timing.js`: waktu tiap baris dan amplop suara untuk mulut (contoh dari rekaman Bagian 1).
- `render.js` memakai Playwright di `/opt/npm-tools/node_modules/playwright` dan Chrome; font Anton dari `/usr/share/fonts/truetype/google-fonts/ofl/anton/`. Cek dulu keduanya ada.

## Cerita baru
Ganti `SCRIPT`, `CAST`, isi `world()`, lalu `K`, `TO`, `PATH`, `SH`, `EMO`, dan cue `audio.py`. Semua waktu memakai `A(id)`/`E(id)` (awal/akhir baris), jadi otomatis ikut rekaman.

## Ide lanjutan
Bagian 2: "Guru Capit Umur 7 Tahun" (Gilang berguru ke Nana, biaya lima puluh ribu).
