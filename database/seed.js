async function seedDatabase(db) {

    const compactDiscCount = db
        .prepare(`
            SELECT COUNT(*) as count
            FROM compact_discs
        `)
        .get();

    if (compactDiscCount.count === 0) {

        const insertCompactDisc = db.prepare(`
            INSERT INTO compact_discs (
                inventory_number,
                album_title,
                disk_size,
                disk_type,
                record_date
            )
            VALUES (?, ?, ?, ?, ?)
        `);

        const compactDisc1 = insertCompactDisc.run(
            "CD001",
            "Hybrid Theory",
            700,
            "CD-R",
            "2024-01-15"
        );

        const compactDisc2 = insertCompactDisc.run(
            "CD002",
            "Meteora",
            700,
            "CD-RW",
            "2024-03-10"
        );

        const compactDisc3 = insertCompactDisc.run(
            "CD003",
            "Nevermind",
            800,
            "DVD-R",
            "2023-12-05"
        );

        const insertMusicDisc = db.prepare(`
            INSERT INTO music_discs (
                compact_disc_id,
                artist,
                genre,
                release_year
            )
            VALUES (?, ?, ?, ?)
        `);

        insertMusicDisc.run(
            compactDisc1.lastInsertRowid,
            "Linkin Park",
            "Nu Metal",
            2000
        );

        insertMusicDisc.run(
            compactDisc2.lastInsertRowid,
            "Linkin Park",
            "Alternative Rock",
            2003
        );

        insertMusicDisc.run(
            compactDisc3.lastInsertRowid,
            "Nirvana",
            "Grunge",
            1991
        );

        console.log("Seed data inserted");
    }
}

module.exports = seedDatabase;
