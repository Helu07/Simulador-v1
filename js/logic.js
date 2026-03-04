// js/logic.js

// Generar un jugador aleatorio
function generatePlayer(region = 'europa', minOvr = 50, maxOvr = 80) {
    const reg = DB0.nombres[region] ? region : 'europa';
    const nom = DB0.nombres[reg][Math.floor(Math.random() * DB0.nombres[reg].length)];
    const ape = DB0.nombres.apellidos[Math.floor(Math.random() * DB0.nombres.apellidos.length)];
    
    const ovr = Math.floor(Math.random() * (maxOvr - minOvr + 1)) + minOvr;
    const pot = Math.min(99, ovr + Math.floor(Math.random() * 20));
    
    // PERSONALIDAD (Mejora sorprendente)
    const traits = ["Leal", "Ambicioso", "Mercenario", "Problemático", "Profesional"];
    const personality = traits[Math.floor(Math.random() * traits.length)];

    return {
        id: "p_" + Math.random().toString(36).substr(2, 9),
        nombre: `${nom} ${ape}`,
        pos: DB0.posiciones[Math.floor(Math.random() * DB0.posiciones.length)],
        edad: 16 + Math.floor(Math.random() * 10),
        ovr: ovr,
        pot: pot,
        club: DB0.clubes[Math.floor(Math.random() * DB0.clubes.length)].nombre,
        valor: calculateValue(ovr, pot),
        moral: 80, // Nueva propiedad
        hype: 1.0,  // Multiplicador de valor (Mejora sorprendente)
        personalidad: personality
    };
}

function calculateValue(ovr, pot) {
    // Fórmula base: OVR al cuadrado para que los cracks valgan muchísimo más
    let base = Math.pow(ovr, 2) * 1000;
    if (pot > 85) base *= 1.5;
    return Math.floor(base);
}

// Enviar un mensaje al buzón
function sendMessage(sender, subject, body) {
    GS.inbox.unshift({
        sender,
        subject,
        body,
        read: false,
        date: new Date().toLocaleDateString()
    });
    GS.unreadMessages++;
    updateHUD();
}

console.log("✅ Logic Engine cargado");