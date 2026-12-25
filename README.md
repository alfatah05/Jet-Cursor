# Balap Garis Nol-G
Game balap 2D zero gravity dengan pesawat berbentuk cursor. Kontrol thrust dan rotate, arena dari data OpenStreetMap.

## Menjalankan
- Main prototipe: buka `index.html`, atau `npm start`.
- Tes: `npm test` (Node 20+).

## Struktur
| Folder | Isi | Status |
|---|---|---|
| `src/game/` | Kontrol, fisika, VFX, SFX, render (prototipe) | jalan |
| `src/core/` | Simpan progres | kerangka |
| `src/systems/` | EXP, kredit, toko dan kustomisasi skin, misi | kerangka |
| `src/modes/` | Race, free roam | kerangka |
| `src/map/` | Muat map per tile | kerangka |
| `tools/` | Impor GeoJSON ke tile | siap dicoba |
| `data/` | Daftar skin, misi, map | contoh |

`kerangka` berarti modulnya ada tetapi **belum tersambung ke game**.
File di `src/game/` adalah script biasa yang berbagi scope global, jadi urutan `<script>` di `index.html` jangan diubah.

## Membuat map
1. Di Overpass Turbo, ambil jalan (`way[highway]`) pada area pilihan, lalu ekspor sebagai GeoJSON.
2. `npm run import-map -- export.geojson data/maps/nama-map`

Skala 10 unit = 1 meter. Jalan dipecah per tile 200 m supaya area luas tidak dimuat sekaligus. Cantumkan "© OpenStreetMap contributors" (lisensi ODbL) di game.

## Roadmap
1. Sambungkan `ChunkStore` ke tabrakan dan render.
2. Sambungkan mode race dan checkpoint.
3. UI misi, EXP, kredit.
4. Toko skin, warna, dan efek.
