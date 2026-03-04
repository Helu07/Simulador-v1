function showPanel(panelId) {
    // Ocultar todos los paneles y quitar clases activas
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    // Mostrar el panel y activar botón
    const targetPanel = document.getElementById(`panel-${panelId}`);
    const targetNav = document.getElementById(`nav-${panelId}`);
    
    if (targetPanel) targetPanel.classList.add('active');
    if (targetNav) targetNav.classList.add('active');

    // Renderizado específico
    if (panelId === 'roster' || panelId === 'dashboard') renderRoster();
    if (panelId === 'inbox') renderInbox();
    updateHUD();
}

function updateHUD() {
    if (!GS) return;
    document.getElementById('m-val').innerText = `$${GS.money.toLocaleString()}`;
    document.getElementById('r-val').innerText = GS.rep;
    document.getElementById('display-week').innerText = GS.week;
    document.getElementById('display-agency-name').innerText = GS.agencyName;
    document.getElementById('display-country').innerText = GS.country;
}

function renderRoster() {
    const tbody = document.getElementById('roster-tbody');
    if (!tbody) return;

    if (!GS || GS.roster.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:40px; color:var(--t2);">No tienes representados.</td></tr>';
        return;
    }

    tbody.innerHTML = GS.roster.map((p, i) => `
        <tr>
            <td>
                <b style="color:white; font-size:16px;">${p.nombre}</b>
                <span class="hype-badge">🔥 Hype: ${p.hype || 0}</span>
                <br><small style="color:var(--t2)">${p.club}</small>
            </td>
            <td style="text-align:center; color:var(--a); font-weight:bold;">${p.ovr}</td>
            <td style="text-align:center;">${p.pos}</td>
            <td style="text-align:right;">
                <button class="btn-sm" onclick="openNegotiation(${i})">NEGOCIAR</button>
            </td>
        </tr>
    `).join('');
}

function renderInbox() {
    const tbody = document.getElementById('inbox-tbody');
    if (!tbody) return;
    tbody.innerHTML = GS.inbox.map((m, i) => `
        <tr onclick="readMessage(${i})" style="cursor:pointer; opacity:${m.read ? 0.5 : 1}">
            <td>${m.sender}</td>
            <td>${m.subject}</td>
            <td style="color:var(--a)">Ver</td>
        </tr>
    `).join('');
}


function advanceWeek() {
    GS.week++;
    
    // Cada semana, hay chance de que el Hype de tus jugadores cambie
    GS.roster.forEach(p => {
        if (!p.hype) p.hype = Math.floor(Math.random() * 20) + 10;
        
        // Simulación de rendimiento
        const luck = Math.random();
        if(luck > 0.8) p.hype += 2; // Gran partido
        if(luck < 0.2) p.hype -= 1; // Mal rendimiento
    });

    // Pequeño feed social aleatorio
    if(GS.roster.length > 0 && Math.random() > 0.7) {
        const randomP = GS.roster[Math.floor(Math.random() * GS.roster.length)];
        sendMessage("Social Media", "Tendencia", `@FootyLeaks: "¿Es ${randomP.nombre} el próximo gran fichaje del verano?"`);
    }

    updateHUD();
    renderRoster();
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }