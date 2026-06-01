const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(
    path.join(__dirname, "database.sqlite")
);

db.exec(`
    CREATE TABLE IF NOT EXISTS compact_discs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,

        inventory_number TEXT NOT NULL,
        album_title TEXT NOT NULL,

        disk_size INTEGER NOT NULL,
        disk_type TEXT NOT NULL,

        record_date TEXT NOT NULL
    )
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS music_discs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,

        compact_disc_id INTEGER NOT NULL,

        artist TEXT NOT NULL,
        genre TEXT NOT NULL,
        release_year INTEGER NOT NULL,

        FOREIGN KEY (compact_disc_id)
        REFERENCES compact_discs(id)
    )
`);

module.exports = db;
