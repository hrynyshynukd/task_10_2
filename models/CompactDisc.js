class CompactDisc {

    constructor(
        inventoryNumber,
        albumTitle,
        diskSize,
        diskType,
        recordDate
    ) {

        this.inventoryNumber = inventoryNumber;
        this.albumTitle = albumTitle;
        this.diskSize = diskSize;
        this.diskType = diskType;
        this.recordDate = recordDate;
    }

    getBaseFields() {

        return {
            "Інвентарний номер": this.inventoryNumber,
            "Назва альбому": this.albumTitle,
            "Об'єм диску": `${this.diskSize} MB`,
            "Тип диску": this.diskType,
            "Дата запису": this.recordDate
        };
    }

    printFields(fields) {

        const maxLength = Math.max(
            ...Object.keys(fields).map(key => key.length)
        );

        for (const [key, value] of Object.entries(fields)) {

            console.log(
                `${key.padEnd(maxLength)} : ${value}`
            );
        }

        console.log("----------------------------------------");
    }

    showInfo() {

        this.printFields(
            this.getBaseFields()
        );
    }
}

module.exports = CompactDisc;
