// js/database.js

const DB0 = {
    clubes: [
        { id: 1, nombre: "Real Madrid", liga: "España", prestigio: 95 },
        { id: 2, nombre: "FC Barcelona", liga: "España", prestigio: 92 },
        { id: 3, nombre: "Manchester City", liga: "Inglaterra", prestigio: 94 },
        { id: 4, nombre: "Liverpool", liga: "Inglaterra", prestigio: 90 },
        { id: 5, nombre: "PSG", liga: "Francia", prestigio: 88 },
        { id: 6, nombre: "Bayern Múnich", liga: "Alemania", prestigio: 91 },
        { id: 7, nombre: "Juventus", liga: "Italia", prestigio: 85 },
        { id: 8, nombre: "River Plate", liga: "Argentina", prestigio: 75 },
        { id: 9, nombre: "Flamengo", liga: "Brasil", prestigio: 76 }
    ],
    nombres: {
        europa: ["Luca", "Stefan", "Hans", "Pierre", "Marc", "Oliver", "Hugo"],
        sudamerica: ["Mateo", "Thiago", "Enzo", "Lautaro", "Facundo", "Diego"],
        apellidos: ["Müller", "García", "Smith", "Rossi", "Silva", "Fernández", "Dubois"]
    },
    posiciones: ["GK", "DEF", "MID", "FWD"],
    regiones: ["europa", "sudamerica", "africa", "asia"]
};

console.log("✅ Database cargada correctamente");