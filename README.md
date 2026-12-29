<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rounded&amp;color=0:14112D,55:352669,100:166865&amp;height=190&amp;text=Skill%20Animasi%20Video%20Short&amp;fontColor=FFFFFF&amp;fontSize=47&amp;fontAlignY=43&amp;desc=DZARELDEVELOPER%20%20%20%2F%20%20%20ANIMATION%20TOOLKIT&amp;descSize=16&amp;descAlignY=68&amp;descColor=B8F7E5" alt="Skill Animasi Video Short — DzarelDeveloper" width="100%">

**Buat film pendek 3D dari naskah, suara, dan karakter ciptaanmu.**

![Renderer](https://img.shields.io/badge/RENDER-WebGL2-7357CF?style=flat-square)
![Audio](https://img.shields.io/badge/AUDIO-Voice%20Over-13796B?style=flat-square)
![Output](https://img.shields.io/badge/MP4-30%20FPS-35435D?style=flat-square)

[Galeri](#galeri) · [Mulai cepat](#mulai-cepat) · [Dubbing](#panduan-suara) · [Kit teknis](#kit-teknis) · [FAQ](#faq)

</div>

## ⚡ Quick Install

```text
Install dan verifikasi skill animasi dari GitHub berikut,
termasuk seluruh file pendukungnya.

https://github.com/DzarelDeveloper/skill-animasi-video-short

Setelah berhasil, tanyakan animasi apa yang ingin saya buat.
```

## Skill Animasi Video Short

Saat karakter bilang “Kok tombolnya nggak jalan?”, penonton perlu melihat apa yang dia klik. Sorot layar, tahan sejenak saat tidak terjadi apa-apa, lalu potong ke ekspresi bingungnya. Tiga shot itu bisa menjelaskan masalah sebelum narator sempat menyebut kata *bug*.

Skill ini membantu kreator menyusun adegan seperti itu untuk komedi, edukasi, tutorial, dan serial pendek. Gunakan dialog sebagai patokan untuk mengatur gerakan, ekspresi, sudut kamera, dan efek suara.

## Galeri

| 01 · Ekspresi | 02 · Interaksi |
| :---: | :---: |
| ![Tokoh berkacamata tersenyum di depan komputer][portrait] | ![Dua tokoh berbicara di meja komputer][dialogue] |
| **Close-up** · Tahan senyum sebelum dialog berikutnya. | **Two-shot** · Perlihatkan pembicara dan reaksi lawan bicara. |

<sub>Contoh produksi dari <i>Arel Anak IT</i> episode 2. Arel dan Ibu hanya contoh pemeran. Proyek latihan yang disertakan dalam kit menggunakan cerita <i>Capit Hoki</i>.</sub>

## Mulai cepat

**1 · Siapkan skill**  
Unduh repositori melalui **Code → Download ZIP**, lalu ekstrak arsip. Buka [folder skill](skills/kartun-boneka-3d/) dan impor seluruh folder ke aplikasi yang mendukung format [SKILL.md](skills/kartun-boneka-3d/SKILL.md). Pertahankan susunan folder di dalamnya.

**2 · Tentukan satu momen utama**  
Siapa yang sedang melakukan sesuatu? Masalah apa yang muncul? Apa yang perlu terlihat agar penonton paham? Jawab ketiga pertanyaan ini sebelum membuat dialog.

**3 · Minta pratinjau**  
Periksa satu gambar pembuka, satu gambar saat masalah muncul, dan satu gambar reaksi. Setelah itu rekam dialog final agar durasi adegan bisa mengikuti suara.

> [!TIP]
> Untuk episode pertama, coba satu lokasi, dua tokoh, dan satu benda penting. Lebih mudah menjaga arah pandang dan posisi benda saat kamera berpindah.

### Coba prompt ini

```text
Gunakan skill ini untuk membuat komedi edukasi 30 detik
tentang seorang pelanggan dan robot kasir yang terlalu harfiah.

Pelanggan meminta dua kotak susu. Robot membawa dua kotak kosong.
Tunjukkan isi kotaknya sebelum pelanggan bereaksi. Biarkan robot
diam sejenak, lalu tampilkan bagaimana pelanggan memperjelas pesanan.

Buat penonton memahami kenapa instruksi yang jelas itu penting.
Gunakan bahasa Indonesia sehari-hari dan pertahankan kostum tiap tokoh.
Siapkan naskah bernomor, versi polos untuk dubbing, dan tiga gambar
pratinjau. Tunggu rekaman suara sebelum menentukan durasi final.
```

**Kunci adegan yang mudah diikuti** — saat tokoh membahas benda atau langkah tertentu, perlihatkan benda atau langkah itu. Beri penonton waktu untuk melihat hasilnya sebelum kamera kembali ke wajah tokoh.

## Panduan suara

Buka [Google AI Studio · Generate Speech](https://aistudio.google.com/generate-speech). Kamu juga bisa memakai rekaman sendiri. Kit menerima audio yang sudah dibuat dan tidak memerlukan API key Google.

### Pilih model sesuai kebutuhan

| Kebutuhan | Rekomendasi awal |
| --- | --- |
| Membuat beberapa draf dengan cepat | **Gemini 3.8 Flash-Lite TTS**. Uji satu adegan pendek sebelum membuat seluruh dialog. |
| Membandingkan detail intonasi | **Gemini 3.8 Flash TTS**. Gunakan kalimat dan nama suara yang sama agar hasilnya mudah dibandingkan. |

Pilihan model bergantung pada ketersediaan di akunmu. Dengarkan pengucapan nama, istilah asing, dan akhir kalimat sebelum memilih versi final.

### Audisi karakter

| Karakter yang dicari | Coba suara | Arahan akting |
| --- | --- | --- |
| Teman yang mudah diajak ngobrol | **Achird** | Bicara santai, seperti menjelaskan sesuatu kepada satu teman. |
| Tokoh komedi yang antusias | **Puck** | Mulai dengan yakin, lalu berhenti sebentar ketika menyadari kesalahan. |
| Mentor yang hangat | **Sulafat** | Beri penekanan lembut pada kata kunci dan sisakan waktu untuk berpikir. |
| Narator yang matang | **Gacrux** | Jaga tempo stabil dan turunkan intonasi di akhir cerita. |

### Pengaturan awal untuk dialog natural

- **Mode** — pilih satu pembicara untuk merekam ulang satu tokoh dengan mudah. Coba dua pembicara jika ingin langsung mendengar percakapan bergantian.
- **Tempo** — mulai dari kecepatan percakapan biasa. Perlambat satu istilah penting, lalu kembali ke tempo semula.
- **Jeda** — untuk penyelarasan otomatis, mulai dengan sekitar 0,5 detik hening antarbaris. Sesuaikan lagi saat menyunting reaksi dan lelucon.
- **Konsistensi** — simpan model, nama suara, arahan, dan satu contoh audio yang sudah disetujui untuk episode berikutnya.
- **Efisiensi** — uji 10–15 detik dahulu. Jika satu kalimat terasa kaku, ulangi kalimat tersebut dan pertahankan bagian yang sudah bagus.

Contoh arahan gaya yang bisa langsung dicoba:

```text
Bicara dalam bahasa Indonesia sehari-hari. Kamu baru menyadari
ada sesuatu yang aneh di depanmu. Awali dengan percaya diri.
Berhenti sebentar sebelum kata terakhir, lalu akhiri dengan
nada heran dan sedikit menahan tawa. Jangan menambahkan dialog.
```

Kalimat uji untuk membandingkan suara:

> “Pesanannya sudah lengkap. Dua kotak susu. Sebentar… susunya mana?”

Pilih hasil yang membuat perubahan emosi terdengar jelas. Jeda di atas adalah arahan akting dan penyuntingan, bukan angka wajib pada antarmuka AI Studio.

[Dokumentasi Gemini TTS](https://ai.google.dev/gemini-api/docs/speech-generation) · [Informasi Flash-Lite TTS](https://aistudio.google.com/docs/models/gemini-3.8-flash-lite-tts)

## Kit teknis

| Tahap | Masukan | Hasil |
| --- | --- | --- |
| Cerita | Premis dan referensi tokoh | Naskah, urutan shot, dan pose |
| Sinkronisasi | Rekaman dialog terurut | Waktu tiap baris dan gerak mulut berbasis amplitudo |
| Render | Adegan WebGL2 dan audio campuran | MP4, 30 fps |

Contoh bawaan memakai kanvas 1080 × 1920. Untuk rasio lain, sesuaikan kanvas, framing kamera, dan posisi teks di salinan kerja sebelum merender.


Kit menyertakan proyek contoh **Capit Hoki** dengan renderer WebGL2. Untuk membuat episode baru, salin isi [kit](skills/kartun-boneka-3d/kit/) ke direktori kerja terpisah. Gunakan salinan tersebut untuk mengubah cerita dan membuat hasil render.

| File | Fungsi |
| --- | --- |
| `char.js` | Pemeran, wajah, serta gerak tangan dan kaki. |
| `scene.js` | Latar, properti, dan objek interaktif. |
| `story.js` | Naskah, pose, arah pandang, perpindahan, kamera, dan ekspresi. |
| `align.py` | Memperkirakan batas dialog berdasarkan jeda suara. |
| `build_vo.py` | Menyusun waktu dialog dan data amplitudo untuk gerak mulut. |
| `gl.js` dan `render.js` | Menggambar adegan 3D dan mengekspor frame. |
| `audio.py` | Menggabungkan suara, musik, dan efek berdasarkan waktu adegan. |

<details>
<summary><b>Persiapan lingkungan dan uji tiga frame</b></summary>


Siapkan Node.js, Playwright, Chrome, Python 3, NumPy, FFmpeg, FFprobe, dan font Anton. Periksa lokasi Playwright di `render.js` dan lokasi font di `index.html`. Keduanya memakai jalur spesifik lingkungan pembuat kit. Sesuaikan pada salinan kerja bila perlu.

Susun semua rekaman menurut urutan naskah menjadi satu file `vo.mp3`. Jika sudah memiliki satu WAV lengkap, konversikan dari direktori kerja:

```bash
ffmpeg -n -i dialog.wav -ac 1 -ar 44100 -b:a 192k vo.mp3
```

Samakan urutan dialog dengan `SCRIPT` di `story.js`. Lalu jalankan langkah berikut dari direktori kerja:

```bash
python3 -I align.py
# Periksa seg.json dan sesuaikan jeda ADD di build_vo.py.
python3 -I build_vo.py
node render.js preview 0,30,90
```

Buka tiga gambar di folder `preview/` untuk memeriksa komposisi. Ikuti [petunjuk produksi lengkap](skills/kartun-boneka-3d/SKILL.md) untuk mengatur efek suara, merender seluruh frame, dan mengekspor MP4.

</details>

### Pemeriksaan akhir

- [ ] Tokoh yang mendengarkan tidak ikut menggerakkan mulut.
- [ ] Ekspresi berubah ketika maksud dialog berubah.
- [ ] Posisi objek konsisten saat kamera berpindah.
- [ ] Teks terbaca di HP dan tidak menutupi wajah atau objek penting.
- [ ] Musik tidak menenggelamkan ucapan.
- [ ] Kalimat terakhir selesai sebelum video berakhir.

## FAQ

**Apakah mengganti suara langsung membuat cerita baru?**  
Rekaman menentukan waktu. Pemeran, latar, kamera, dan aksi tetap perlu disesuaikan dengan cerita.

**Kenapa dialog bisa bergeser?**  
Penyelarasan menggunakan keheningan, bukan pengenalan kata. Napas panjang atau jeda di tengah kalimat bisa dianggap sebagai pemisah. Periksa `seg.json` sebelum melanjutkan.

**Kenapa gambar lama masih muncul setelah revisi?**  
Renderer melewati frame yang sudah tersimpan. Gunakan nama direktori keluaran baru untuk setiap revisi.

---

<p align="center">Paket dasar <i>Nil-kacaurus 3D</i> · Dokumentasi dan contoh oleh <a href="https://github.com/DzarelDeveloper"><b>DzarelDeveloper</b></a></p>

[portrait]: https://raw.githubusercontent.com/DzarelDeveloper/skill-animasi-video-short/a02e8f3efca9a04e756bb5924cfbde8bd3bab816/portrait.jpg
[dialogue]: https://raw.githubusercontent.com/DzarelDeveloper/skill-animasi-video-short/a02e8f3efca9a04e756bb5924cfbde8bd3bab816/dialogue.jpg
