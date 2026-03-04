let GS = null;

function startGame() {
    const nameInput = document.getElementById('agent-name');
    const agencyInput = document.getElementById('agency-name');
    
    GS = {
        agentName: nameInput.value || "Agente",
        agencyName: agencyInput.value || "Elite Agency",
        country: document.getElementById('agency-country').value,
        money: 50000,
        rep: 10,
        week: 1,
        roster: [],
        inbox: [],
        unreadMessages: 0,
        scoutingResults: []
    };

    // Cambio de pantalla agresivo
    document.getElementById('home').style.display = 'none';
    document.getElementById('game').classList.add('active');
    document.getElementById('game').style.display = 'block';
    
    closeModal('modal-new');
    
    sendMessage("Sistema", "Bienvenida", `Bienvenido a ${GS.agencyName}. Tu objetivo es convertirte en el mejor representante del mundo.`);
    updateHUD();
    renderRoster();
}

function performScouting() {
    const cost = parseInt(document.getElementById('scout-tier').value);
    if(GS.money < cost) {
        alert("¡No tienes fondos suficientes para enviar un ojeador!");
        return;
    }
    
    GS.money -= cost;
    // Asumiendo que generatePlayer existe en logic.js
    GS.scoutingResults = [generatePlayer(), generatePlayer(), generatePlayer()];
    renderScouting(GS.scoutingResults);
    updateHUD();
}

function renderScouting(players) {
    const tbody = document.getElementById('scouting-tbody');
    tbody.innerHTML = players.map((p, i) => `
        <tr>
            <td><b style="color:white;">${p.nombre}</b></td>
            <td style="text-align:center;">${p.pos}</td>
            <td style="text-align:center; color:var(--a); font-weight:bold;">${p.ovr}</td>
            <td style="text-align:center;"><button class="btn-sm" onclick="signPlayer(${i})">FIRMAR</button></td>
        </tr>
    `).join('');
}

function signPlayer(idx) {
    const p = GS.scoutingResults[idx];
    GS.roster.push(p);
    GS.scoutingResults.splice(idx, 1);
    
    sendMessage("Agencia", "Contrato Firmado", `Felicidades, ahora representas a ${p.nombre}.`);
    
    renderScouting(GS.scoutingResults);
    renderRoster();
    updateHUD();
}

function sendMessage(sender, subject, body) {
    GS.inbox.unshift({sender, subject, body, read: false, id: Date.now()});
    updateHUD();
}

function readMessage(idx) {
    const msg = GS.inbox[idx];
    msg.read = true;
    document.getElementById('msg-title').innerText = msg.subject;
    document.getElementById('msg-body').innerText = msg.body;
    openModal('modal-msg');
    renderInbox();
}

function advanceWeek() {
    GS.week++;
    if (Math.random() < 0.1) {
        sendMessage("Mercado", "Rumores", "Varios clubes están preguntando por nuevas promesas.");
    }
    updateHUD();
}

function openNegotiation(playerIndex) {
    const p = GS.roster[playerIndex];
    const baseOffer = (p.ovr * 1000) + (p.hype * 500);
    
    // Generamos un club interesado aleatorio
    const clubs = ["Real Madrid", "Man City", "PSG", "Juventus", "Bayern"];
    const club = clubs[Math.floor(Math.random() * clubs.length)];

    document.getElementById('msg-title').innerText = `NEGOCIACIÓN: ${club}`;
    document.getElementById('msg-body').innerHTML = `
        <div style="text-align:center; margin-bottom:20px;">
            <p>El club <b>${club}</b> quiere fichar a <b>${p.nombre}</b>.</p>
            <h1 style="color:var(--a); margin:10px 0;">$${baseOffer.toLocaleString()}</h1>
            <p style="font-size:12px; color:var(--t2);">Tu comisión (10%): $${(baseOffer * 0.1).toLocaleString()}</p>
        </div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
            <button class="btn-primary" onclick="acceptOffer(${playerIndex}, ${baseOffer})">ACEPTAR</button>
            <button class="btn-sm" onclick="closeModal('modal-msg')">RECHAZAR</button>
        </div>
    `;
    openModal('modal-msg');
}

function acceptOffer(idx, amount) {
    const p = GS.roster[idx];
    const commission = amount * 0.1;
    GS.money += commission;
    GS.rep += 5;
    
    sendMessage("Traspaso", "Éxito", `Has cerrado el traspaso de ${p.nombre}. Comisión: $${commission.toLocaleString()}`);
    
    // El jugador se va de la agencia (o podrías marcarlo como vendido)
    GS.roster.splice(idx, 1);
    
    closeModal('modal-msg');
    renderRoster();
    updateHUD();
}