const matchesDiv = document.getElementById("matches");

async function fetchMatches() {
    try {
        // This calls the serverless function when deployed on Netlify or similar:
        const response = await fetch("/.netlify/functions/matches");
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        displayMatches(data.response || []);
    } catch (error) {
        matchesDiv.innerHTML = "حدث خطأ أثناء تحميل المباريات. للتجربة محلياً افتح ملف 'script_direct.js' وادخل API key.";
        console.error(error);
    }
}

function displayMatches(matches) {
    if (!matches || matches.length === 0) {
        matchesDiv.innerHTML = "لا توجد مباريات حية الآن.";
        return;
    }
    matchesDiv.innerHTML = "";
    matches.forEach(match => {
        const container = document.createElement('div');
        const league = document.createElement('div');
        league.className = 'league';
        league.textContent = match.league ? (match.league.name + ' - ' + (match.league.round || '')) : '';
        const div = document.createElement("div");
        div.className = "match";
        div.innerHTML = `
            <div style="flex:1; text-align:left;">
                <div class="team">${match.teams.home.name}</div>
                <div class="timestamp">${match.fixture ? match.fixture.status.short + ' • ' + (match.fixture ? match.fixture.date : '') : ''}</div>
            </div>
            <div style="flex:0 0 110px; text-align:center;" class="score">${match.goals.home} - ${match.goals.away}</div>
            <div style="flex:1; text-align:right;">
                <div class="team">${match.teams.away.name}</div>
            </div>
        `;
        container.appendChild(league);
        container.appendChild(div);
        matchesDiv.appendChild(container);
    });
}

// أول تحميل
fetchMatches();
// تحديث كل 60 ثانية
setInterval(fetchMatches, 60000);
