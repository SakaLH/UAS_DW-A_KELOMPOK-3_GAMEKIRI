# LAPORAN TUGAS BESAR PRAKTIKUM DESAIN WEB - A

| Nama  | NPM |
| :--- | :--- |
| Saka Laksamana Harimurti | 4525210067 |
| Ridho Sachlan | 4525210066 |
| Prevansyah Sjafar | 4525210057 |
| Satria Mahardika | 4525210068 |
| Muhammad Rafif Akbar | 4525210125 |

---

## GameKiri — Website Komunitas Esports dan Pendaftaran Turnamen

Laporan ini menjelaskan rancangan website GameKiri, sebuah platform komunitas esports dan pendaftaran lomba esport. Laporan mencakup tiga hal yaitu website yang direpresentasikan oleh mockup desktop, wireframe sebagai kerangka struktur halaman, serta mockup modal untuk aturan umum dan detail turnamen.

Website dirancang sebagai satu halaman panjang (single-page landing) yang dibuka dari atas ke bawah. Pengguna dapat melihat katalog turnamen, memahami cara daftar, lalu mengisi formulir pendaftaran tanpa berpindah halaman. Aturan dan detail turnamen ditampilkan lewat modal (jendela pop-up) di atas halaman.


---

## Struktur Halaman

Susunan halaman dari atas ke bawah adalah sebagai berikut.

**Navbar.** Berisi logo GameKiri di kiri dan empat menu: Beranda (ditandai aktif dengan warna kuning), Katalog Turnamen, Komunitas, dan Alur Daftar. Di kanan terdapat tombol kuning "Daftar Sekarang". Garis gradien merah-kuning-biru memisahkan navbar dari konten.

**Hero.** Bagian pembuka dengan latar biru gelap. Terdapat badge "Season 2026 • Pendaftaran Dibuka", judul besar "Bangun Tim. Rebut Juara." (kata "Juara" berwarna kuning), deskripsi singkat, dua tombol ajakan ("Lihat Katalog" merah dan "Aturan Umum" berbentuk garis tepi), serta tiga angka statistik: 6 Turnamen, 1.200+ Member, dan Rp 75 Jt Total Hadiah. Di sisi kanan ada ilustrasi logo GameKiri dengan tagline "Daftar, Ikuti, Menangkan" dan tombol "Daftar Sekarang".

**Banner Early Bird.** Strip kuning di bawah hero yang berisi promo potongan biaya pendaftaran 20 persen, dan dapat ditutup dengan tombol ×.

**Katalog Turnamen.** Judul "Katalog Turnamen" dengan empat filter berbentuk pil: Semua (aktif, merah), Mobile, PC, dan Console. Di bawahnya terdapat enam kartu turnamen dalam grid tiga kolom. Setiap kartu berisi label kategori berwarna, nama turnamen, deskripsi singkat, hadiah, jumlah slot, tanggal mulai, dan tombol "Lihat Detail". Penjelasan tiap turnamen ada di bagian 6.

**Kenapa Gabung GameKiri?** Di sisi kiri terdapat paragraf pengenalan komunitas dan tombol "Gabung Komunitas". Di sisi kanan terdapat empat kartu keunggulan: Scrim Mingguan, Coaching & Workshop, Peringkat Komunitas, dan Fair Play.

**Alur Pendaftaran.** Lima langkah berurutan dalam kartu bernomor, yaitu:
1. Pilih turnamen dari katalog dan baca detailnya.
2. Isi formulir pendaftaran dengan data tim yang valid.
3. Lakukan pembayaran dan unggah bukti ke panitia.
4. Konfirmasi slot melalui email dan grup Discord.
5. Ikuti technical meeting, lalu siap bertanding.

Di sebelah kanan terdapat panel gelap "Syarat Peserta" yang berisi tiga syarat (minimal 15 tahun, memiliki akun game aktif atas nama sendiri, dan bersedia mengikuti aturan fair play) serta informasi bantuan.

**Formulir Pendaftaran Turnamen.** Kartu putih di tengah latar biru gelap dengan field berikut:
- Nama Lengkap (wajib)
- Email (wajib)
- Nama Tim (wajib)
- Pilih Turnamen (dropdown, wajib)
- Status Peserta (pilihan radio: Mahasiswa atau Umum, wajib)
- Catatan untuk Panitia (area teks opsional, placeholder berisi contoh "anggota tim, ID game, atau pertanyaan lain")
- Checkbox persetujuan aturan dan syarat turnamen (wajib)

Tombol "Reset" (garis tepi) dan "Kirim Pendaftaran" (merah) berada di kanan bawah.

**Footer.** Latar gelap dengan garis kuning di atas. Berisi logo dan tagline "Komunitas esports dan pendaftaran turnamen gaming. Main seru, bersaing sehat.", daftar menu (Beranda, Katalog, Komunitas, Daftar), kontak (email, Instagram @gameKiri.id, dan Discord "GameKiri Community"), serta keterangan hak cipta © 2026 GameKiri.

---

## Wireframe

Wireframe adalah kerangka tanpa warna dan tanpa gambar final. Fungsinya adalah menyepakati struktur halaman dan isi konten sebelum tampilan visual dikerjakan. Pada wireframe, warna diganti abu-abu, font diganti font sans-serif standar, dan semua gambar diganti kotak placeholder.

Placeholder tersebut diberi label supaya pembaca tahu gambar apa yang harus dipasang nanti. Logo navbar dan footer ditandai dengan kotak "LOGO". Area ilustrasi hero ditandai "GAMBAR HERO". Setiap kartu turnamen memiliki kotak abu-abu dengan nama game-nya, misalnya "MOBILE LEGENDS", "VALORANT", atau "DOTA 2".

Wireframe memuat seluruh bagian yang ada di mockup, mulai dari navbar, hero, banner Early Bird, katalog, kenapa gabung, alur pendaftaran dan syarat, formulir, hingga footer. Tombol dan filter juga digambar dengan gaya yang sama dengan mockup, hanya berbeda warnanya. Dua modal (aturan umum dan detail turnamen) juga tersedia dalam bentuk wireframe.

Wireframe modal aturan memuat judul "Aturan Umum Turnamen", empat aturan, dan tombol "Saya Mengerti". Wireframe modal detail memuat judul turnamen, placeholder gambar, deskripsi, dan rincian (game, format, hadiah, biaya, jadwal), serta tombol "Tutup" dan "Daftar Turnamen Ini".

![alt text](<assets/img/GameKiri — Wireframe desktop.png>)
![alt text](<assets/img/GameKiri — Wireframe modal detail.png>)
![alt text](<assets/img/GameKiri — Wireframe modal aturan.png>)

---

## Mockup

Mockup adalah versi visual lengkap dari wireframe. Warna, font, gambar, dan gaya komponen sudah diterapkan. Mockup menggunakan palet biru navy gelap sebagai warna dasar, merah dan kuning sebagai warna aksen, dan biru terang sebagai warna pendukung. Gaya ini sesuai dengan tema esports dan gaming. Font judul bergaya futuristik dan dipakai untuk heading serta tombol utama.

![alt text](<assets/img/GameKiri — Mockup desktop.png>)
![alt text](<assets/img/GameKiri — Mockup modal detail.png>)
![alt text](<assets/img/GameKiri — Mockup modal aturan.png>)

---

## Fitur Interaktif

| Fitur | Cara kerja |
|---|---|
| Filter katalog | Tombol dengan `data-filter` menambah atau menghapus kelas `d-none-gz` pada kartu sesuai `data-kategori` | 
| Modal detail turnamen | Setiap tombol "Lihat Detail" menyimpan data di atribut `data-*`. Saat modal dibuka, `main.js` mengisi judul, gambar, deskripsi, game, format, hadiah, biaya, dan jadwal | 
| Modal aturan umum | Modal Bootstrap biasa dengan empat aturan | 
| Banner Early Bird | Alert Bootstrap dengan tombol tutup | 
| Formulir pendaftaran | Validasi HTML5 saat dikirim. Jika valid, menampilkan alert sukses, lalu mengosongkan formulir | 
| Tombol "Daftar Turnamen Ini" | Menutup modal lalu menggulir ke formulir | 
| Navigasi responsif | Menu collapse dengan tombol hamburger di layar kecil | 
| Gulir halus | `scroll-behavior: smooth` dengan `scroll-padding-top: 76px` agar tidak tertutup navbar | 
| Animasi hover | Kartu naik saat disorot, tombol naik sedikit. Animasi dimatikan untuk pengguna yang memilih mengurangi gerakan | 

---

## Desain Visual

### Palet warna

Warna didefinisikan sebagai variabel CSS di `:root`.

| Kode | Penggunaan |
|---|---|
| `#e63946` | Tombol utama, badge Mobile MOBA, filter aktif |
| `#c1272d` | Hover tombol merah |
| `#1d4ed8` | Tombol "Lihat Detail", judul merek, garis fitur |
| `#1e3a8a` | Latar gradien hero dan hover biru |
| `#ffc107` | Aksen, tombol "Daftar Sekarang", banner Early Bird, statistik |
| `#0b1026` | Latar navbar, footer, dan panel syarat |
| `#f4f6ff` | Latar halaman dan kartu fitur |
| `#1b1f3b` | Teks utama |
| `#6b7194` | Teks pendukung |

Kombinasi merah, kuning, biru, dan navy ini sama dengan palet pada mockup.

---

### Tipografi

Judul dan tombol memakai font Orbitron, sedangkan teks isi memakai Rajdhani. Keduanya dideklarasikan di CSS dengan cadangan `Segoe UI`, `Tahoma`, dan `sans-serif`. Namun kedua font tidak dimuat dari internet (lihat bagian 9). Akibatnya, tampilan di komputer pengguna akan memakai font cadangan kecuali font tersebut sudah terpasang.

---

### Komponen kartu turnamen

Setiap kartu memiliki gambar bagian atas dengan rasio 16:9, badge kategori, judul, deskripsi, daftar hadiah dan slot, serta tombol. Kartu memiliki garis bawah kuning yang berubah merah saat disorot. Warna badge ditentukan per game, bukan per kategori. Akibatnya, kategori Mobile memakai warna merah (MLBB, PUBG) dan kuning (Free Fire). Kategori PC memakai biru (Valorant) dan kuning (Dota 2).

---

## Data Turnamen

Data berikut diambil langsung dari kartu dan atribut `data-*` di `index.html`.

| No | Turnamen | Kategori | Format | Hadiah | Slot | Biaya | Jadwal |
|---|---|---|---|---|---|---|---|
| 1 | GameKiri Cup: Mobile Legends | Mobile | 5v5, Single Elimination (BO3, final BO5) | Rp 20.000.000 | 32 tim | Rp 250.000 / tim | 12–20 Des 2026 |
| 2 | GameKiri Arena: Valorant | PC | 5v5, Double Elimination (BO1, final BO3) | Rp 15.000.000 | 16 tim | Rp 300.000 / tim | 19–21 Des 2026 |
| 3 | GameKiri Rush: Free Fire | Mobile | Squad 4 pemain, sistem poin (kill dan placement) | Rp 10.000.000 | 48 squad | Rp 150.000 / squad | 5–10 Jan 2027 |
| 4 | GameKiri Clash: PUBG Mobile | Mobile | Squad 4 pemain, 3 map (Erangel, Miramar, Sanhok) | Rp 12.000.000 | 25 squad | Rp 200.000 / squad | 16–17 Jan 2027 |
| 5 | GameKiri League: EA FC | Console | 1v1, fase grup lalu knockout (2 x 6 menit) | Rp 8.000.000 | 64 pemain | Rp 100.000 / pemain | 23–24 Jan 2027 |
| 6 | GameKiri Open: Dota 2 | PC | 5v5, Swiss Stage lalu Playoff (BO3) | Rp 10.000.000 | 16 tim | Rp 275.000 / tim | 30 Jan – 1 Feb 2027 |

Jumlah seluruh hadiah adalah Rp 75.000.000, sesuai dengan angka "Rp 75 Jt Total Hadiah" di hero.

---
