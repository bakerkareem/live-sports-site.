// للتجربة المحلية فقط: هذا الملف يحتوي API key مباشر (غير آمن للرفع للمستودعات العامة).
const matchesDiv = document.getElementById("matches");
const API_KEY = "7043795fb4ae0c8d866437648acc4eed"; // <- مفتاحك (مضمن هنا للتجربة المحلية)

async function fetchMatchesDirect() {
    try {
        const response = await fetch("https://v3.football.api-sports.io/fixtures?live=all", {
            method: "GET",
            headers: { "x-apisports-key": API_KEY }
        });
        const data = await response.json();
        displayMatches(data.response || []);
    } catch (error) {
        matchesDiv.innerHTML = "حدث خطأ أثناء تحميل المباريات (تجربة محلية).";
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

fetchMatchesDirect();
setInterval(fetchMatchesDirect, 60000);
