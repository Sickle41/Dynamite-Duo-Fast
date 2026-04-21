export const database = {
    heroes: [
        {
            id: 1,
            name: "Dynoguy",
            power: "Fire blasts"
        },
        {
            id: 2,
            name: "Hyperspeed",
            power: "Super speed"
        }
    ],

    villains: [
        {
        id: 1,
        name: "No Touchy",
        power: "Disintegration"
        },
        {
            id: 2,
            name: "Sub-Zero",
            power: "Ice Blasts"
        }
    ]
}

export const getVillains = () => {
    return structuredClone(database.villains);
}
