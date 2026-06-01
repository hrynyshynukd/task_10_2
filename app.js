const db = require("./database/db");
const seedDatabase = require("./database/seed");

const CompactDisc = require("./models/CompactDisc");
const MusicDisc = require("./models/MusicDisc");

function createCompactDisc(cd) {

    return new CompactDisc(
        cd.inventory_number,
        cd.album_title,
        cd.disk_size,
        cd.disk_type,
        cd.record_date
    );
}

function createMusicDisc(record) {

    return new MusicDisc(
        record.inventory_number,
        record.album_title,
        record.disk_size,
        record.disk_type,
        record.record_date,

        record.artist,
        record.genre,
        record.release_year
    );
}

function showAllCompactDiscs() {

    const cds = db.prepare(`
        SELECT *
        FROM compact_discs
    `).all();

    console.log("\n=== Усі компакт-диски ===\n");

    cds.forEach(cd => {

        const disc = createCompactDisc(cd);

        disc.showInfo();
    });
}

function showAllMusicDiscs() {

    const musicDiscs = db.prepare(`
        SELECT
            compact_discs.*,

            music_discs.artist,
            music_discs.genre,
            music_discs.release_year

        FROM music_discs

        INNER JOIN compact_discs
        ON compact_discs.id = music_discs.compact_disc_id
    `).all();

    console.log("\n=== Музичні компакт-диски ===\n");

    musicDiscs.forEach(record => {

        const disc = createMusicDisc(record);

        disc.showInfo();
    });
}

function sortByRecordDate() {

    const cds = db.prepare(`
        SELECT *
        FROM compact_discs
        ORDER BY record_date
    `).all();

    console.log("\n=== Сортування за датою запису ===\n");

    cds.forEach(cd => {

        const disc = createCompactDisc(cd);

        disc.showInfo();
    });
}

function findByAlbum(albumTitle) {

    const records = db.prepare(`
        SELECT
            compact_discs.*,

            music_discs.artist,
            music_discs.genre,
            music_discs.release_year

        FROM compact_discs

        LEFT JOIN music_discs
        ON compact_discs.id = music_discs.compact_disc_id

        WHERE compact_discs.album_title = ?
    `).all(albumTitle);

    console.log(`\n=== Пошук альбому: ${albumTitle} ===\n`);

    if (records.length === 0) {

        console.log("Альбом не знайдено.");

        return;
    }

    records.forEach(record => {

        if (
            record.artist &&
            record.genre &&
            record.release_year
        ) {

            const disc = createMusicDisc(record);

            disc.showInfo();

        } else {

            const disc = createCompactDisc(record);

            disc.showInfo();
        }
    });
}

async function main() {

    await seedDatabase(db);

    showAllCompactDiscs();

    showAllMusicDiscs();

    sortByRecordDate();

    findByAlbum("Meteora");
}

main();