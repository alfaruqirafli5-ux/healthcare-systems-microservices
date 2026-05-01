const Database = require('better-sqlite3');
const path = require('path');

// Membuka database (akan otomatis membuat file jika belum ada)
const db = new Database(path.join(__dirname, 'data', 'patients.db'));

// Membuat tabel
db.prepare(`
  CREATE TABLE IF NOT EXISTS patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nik TEXT UNIQUE,
    nama TEXT,
    tanggal_lahir TEXT
  )
`).run();

// Cek data dummy
const row = db.prepare("SELECT count(*) as count FROM patients").get();
if (row.count === 0) {
    const insert = db.prepare("INSERT INTO patients (nik, nama, tanggal_lahir) VALUES (?, ?, ?)");
    insert.run('12345', 'Budi Santoso', '1990-05-20');
}

module.exports = db;