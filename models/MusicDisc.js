const CompactDisc = require("./CompactDisc");

class MusicDisc extends CompactDisc {

    constructor(
        inventoryNumber,
        albumTitle,
        diskSize,
        diskType,
        recordDate,
        artist,
        genre,
        releaseYear
    ) {

        super(
            inventoryNumber,
            albumTitle,
            diskSize,
            diskType,
            recordDate
        );

        this.artist = artist;
        this.genre = genre;
        this.releaseYear = releaseYear;
    }

    showInfo() {

        const fields = {
            ...this.getBaseFields(),

            "Виконавець": this.artist,
            "Жанр": this.genre,
            "Рік випуску": this.releaseYear
        };

        this.printFields(fields);
    }
}

module.exports = MusicDisc;