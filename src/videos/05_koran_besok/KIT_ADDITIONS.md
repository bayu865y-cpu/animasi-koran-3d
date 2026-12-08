# Penambahan kit untuk "Koran Besok" (05_koran_besok)

Prop baru bergaya kit (flat toon, outline gelap, material standar) di `set.tsx`:
- `PressProp` — mesin cetak tua di depan kantor koran THE OKLAHOMA NEWS
  (x 13.0, z 6.2): badan besi gelap + rol atas + roda gila di muka depan
  yang berputar saat mencetak + nampan kertas + lembar koran segar yang
  meluncur keluar dari slot di shot 'temu' (tetap keluar di 'penjelasan' /
  'end'). Badan mesin berpendar (emissive kuning) di 'temu' saat mesin
  menyala sendiri, sisa pendaran kecil di 'penjelasan' / 'end'.
- `NewspaperProp` — koran lipat dengan garis headline di atas nampan
  keluaran mesin (x 13.0, z 6.55, y 1.06) + bundel 3 koran berikat tali di
  dekat pintu untuk rute pagi paperboy.

Kamera (takes.ts): prop bernama `koran` dan `press_tua` untuk insert ECU
tepat saat kata "besok" (hook), "basah" (bukti), "menyala" (temu), dan
"terjadi" kedua (penjelasan) diucapkan. Subjek prop memakai prefix
'prop:' (pelajaran dari 04_roti_jam_lima — tanpa prefix kamera jadi NaN).

Karakter: semua dari bank 20 karakter (paperboy, banker, grandma, cop) —
tanpa karakter baru. Ekspresi yang dipakai sudah ada di engine.

Catatan batas engine:
- Tidak ada TOD malam di engine ('day' | 'golden' | 'workshop' |
  'indoor'); shot tengah malam ('selidik' / 'temu') memakai 'golden'
  (tier outdoor paling gelap) + MOOD 0.85.
- Jam di StreetClock satu nilai untuk seluruh video: 06:00 (jam enam
  pagi) — shot tengah malam tetap menampilkan jam 6.
- Kata kutipan di timeline ("Bank, "Hujan) memakai escape \" di string
  TypeScript.
