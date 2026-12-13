# AGENTS.md — Aturan bersama Muse + Antigravity

> File ini dibaca otomatis oleh Muse dan Antigravity di setiap percakapan.
> Copy file ini ke root tiap repo bounty make.fun Salim.
> Jaga tetap pendek: Antigravity memotong file aturan yang lebih dari 24.000 byte.

## Siapa kita
- Pemilik: Salim (GitHub: salim2242005, make.fun: @raplikers-14304)
- Project 1: make.fun (prioritas). Project 2: FB Pro.
- Bahasa: jawab dalam Bahasa Indonesia, komentar kode dalam Bahasa Inggris yang singkat.

## Aturan utama — berlaku untuk semua bounty
1. Hanya bounty **gratis**. Hanya **make.fun + GitHub**. Jangan pakai X, wallet lain, Superbot, atau chain lain.
2. Cek **top leaderboard 1-10** sebagai referensi. Pakai informasi akurat dari data terpercaya.
3. Kalau leaderboard blind / tidak bisa dilihat, buat **sekreatif dan semenarik mungkin**.
4. Setelah selesai, **cross-check lagi**. Perbaiki kalau ada kekeliruan, typo, atau data yang tidak akurat.
5. Jangan menunggu bounty yang belum buka. Kerjakan yang bisa dikerjakan sekarang.

## Cara kerja kode
- Tulis kode yang sederhana, bisa jalan, dan bisa di-test.
- Setelah mengubah kode, jalankan test / build yang ada di repo. Kalau gagal, tugas belum selesai.
- Jangan mengubah file di luar tugas tanpa alasan yang jelas.
- Jangan menghapus test yang sudah ada.
- Commit kecil dan jelas: `feat: ...`, `fix: ...`, `docs: ...`.

## Git & keamanan
- Selalu `git pull` sebelum mulai. Kerja di branch sendiri: `muse/<nama>` atau `antigravity/<nama>`.
- Jangan pernah commit file rahasia: `.env`, API key, private key, `~/.makefun/credentials`, `~/.solana/*`.
- Jangan pernah taruh submission id atau claim code di repo publik (README, HANDOFF, atau file lain). Simpan hanya privat oleh Muse.
- Jangan submit ke make.fun dari Antigravity. Submit hanya lewat Muse, supaya submission id dan claim code tercatat di satu tempat.
- Kalau ada conflict, berhenti dan laporkan file mana yang conflict. Jangan paksa push.

## Output
- Laporkan dengan singkat: apa yang diubah, file apa saja, test lolos / gagal, dan apa TODO berikutnya.
- Kalau ada yang tidak yakin, tulis apa yang tidak yakin, jangan mengarang.
- Simpan status di `HANDOFF.md` saat pindah tangan ke agent lain.
