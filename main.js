const STORAGE_KEY = 'diet_marble_v40_final';
const listKal = ["집에서 하는 유산소 운동 끝판왕 [칼소폭]", "전신 다이어트 최고의 운동 [칼소폭 찐 매운맛]", "유산소 최고의 운동 다이어트 [칼소폭 매운맛]", "집에서 하는 칼로리 소모 폭탄 운동 [칼소폭3]", "단기간 살빠지는 전신 운동 [칼소폭 찐 핵매운맛]"];
const list30 = ["하루 6분! 누워서 하는 다리라인 챌린지", "팔뚝살 빠지는 최고의 운동 챌린지", "7분 뱃살파괴 플랭크 다이어트 챌린지", "정말 쉬운 전신 유산소 다이어트 챌린지", "하체 비만 탈출을 위한 30일 다이어트"];

const events = [
    "🎁 치팅데이 찬스! 오늘 미션은 안 해도 돼요.",
    "🔥 버닝 타임! 오늘 운동 후 물 500ml 원샷!",
    "💪 근력 보너스! 스쿼트 20개 추가!",
    "🧘 명상의 시간! 스트레칭 5분 더 하기.",
    "🍏 건강 보너스! 오늘 설탕 들어간 음료 금지.",
    "🚶 걷기 추가! 오늘 평소보다 2000보 더 걷기.",
    "💧 수분 충전! 오늘 물 2L 이상 마시기.",
    "🥗 클린 식단! 오늘 한 끼는 샐러드로 먹기.",
    "📸 눈바디 체크! 거울 보고 나 자신 칭찬하기.",
    "🚫 야식 금지! 오늘 저녁 7시 이후 금식.",
    "⚡ 에너지 UP! 따뜻한 차 한 잔 마시기.",
    "🌈 긍정 파워! 다이어트 성공한 모습 상상하기.",
    "🦵 다리 붓기 제거! 자기 전 L자 다리 10분.",
    "🍎 사과 한 알! 내일 아침은 사과로 시작하기.",
    "😴 꿀잠 보너스! 오늘 7시간 이상 푹 자기에 도전.",
    "🥛 유산균 타임! 요거트나 유산균 챙겨 먹기.",
    "🍫 당분 주의! 오늘 과자, 초콜릿 멀리하기.",
    "🧗 계단 이용! 오늘 엘리베이터 대신 계단 타기.",
    "💃 댄스 타임! 좋아하는 노래 한 곡에 춤추기.",
    "🍵 독소 배출! 따뜻한 물 자주 마시기."
];

const defaultData = { 
    p: { step: 1, first: 0, history: [], currentMissions: [0, 0], height: 0, target: 0 }, 
    w: { step: 1, first: 0, history: [], pw: "", currentMissions: [0, 0], height: 0, target: 0 },
    isDarkMode: false
};

let gameData = (function() {
    let saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultData));
})();

['p', 'w'].forEach(id => {
    if (!gameData[id].currentMissions) gameData[id].currentMissions = [0, 0];
    if (gameData[id].height === undefined) gameData[id].height = 0;
    if (gameData[id].target === undefined) gameData[id].target = 0;
    if (!gameData[id].history) gameData[id].history = [];
});

let checks = { p: {ex1:false, ex2:false}, w: {ex1:false, ex2:false} };
let weightChart;

window.toggleDarkMode = function() {
    gameData.isDarkMode = !gameData.isDarkMode;
    document.body.classList.toggle('dark-mode', gameData.isDarkMode);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameData));
}

window.saveSetup = function(id) {
    const panel = document.getElementById(`panel-${id}`);
    const heightIn = panel.shadowRoot.getElementById('height');
    const targetIn = panel.shadowRoot.getElementById('target');
    
    gameData[id].height = parseFloat(heightIn.value) || 0;
    gameData[id].target = parseFloat(targetIn.value) || 0;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameData));
    updateUI();
}

window.showDayLog = function(dayNum) {
    const pLogs = gameData.p.history.filter(h => (h.d - 1) % 40 + 1 === dayNum);
    const wLogs = gameData.w.history.filter(h => (h.d - 1) % 40 + 1 === dayNum);
    if(pLogs.length === 0 && wLogs.length === 0) return alert(`Day ${dayNum} 칸에는 아직 기록이 없습니다.`);
    let msg = `[ ${dayNum}번 칸 기록 ]\n`;
    pLogs.forEach(l => msg += `\n양철현: Day ${l.d} / ${l.w}kg\n추가: ${l.extra || '-'}`);
    if(wLogs.length > 0) {
        msg += `\n\n--- 이현지 님 ---`;
        if(gameData.w.pw && prompt("현지 비밀번호:") !== gameData.w.pw) msg += `\n비밀번호 틀림 (기록 보호)`;
        else wLogs.forEach(l => msg += `\nDay ${l.d} / ${l.w}kg\n추가: ${l.extra || '-'}`);
    }
    alert(msg);
}

function calcBMI(w, h) {
    if (!w || !h || h <= 0) return "--";
    const bmi = (w / ((h/100) * (h/100))).toFixed(1);
    let status = "";
    if (bmi < 18.5) status = "(저)";
    else if (bmi < 23) status = "(정상)";
    else if (bmi < 25) status = "(과)";
    else status = "(비만)";
    return bmi + status;
}

function updateUI() {
    if (gameData.isDarkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');

    ['p', 'w'].forEach(id => {
        try {
            const d = gameData[id];
            const panel = document.getElementById(`panel-${id}`);
            if (!panel || !panel.shadowRoot) return;

            const m1Idx = d.currentMissions[0];
            const m2Idx = d.currentMissions[1];
            
            // Update board center missions
            document.getElementById(`${id}-m1`).textContent = "❶ " + (listKal[m1Idx] || "유산소 미션");
            document.getElementById(`${id}-m2`).textContent = "❷ " + (list30[m2Idx] || "근력 미션");
            
            // Update panel attributes
            panel.setAttribute('day', d.step);
            
            // Update panel stats
            const last = d.history.length > 0 ? d.history[d.history.length-1].w : 0;
            const diff = d.first && last ? (last - d.first).toFixed(1) : "--";
            const bmi = calcBMI(last, d.height);
            let percent = 0;
            if (d.target && d.first && last && (d.first - d.target > 0)) {
                const totalGoal = d.first - d.target;
                const currentLoss = d.first - last;
                percent = Math.min(Math.max((currentLoss / totalGoal) * 100, 0), 100).toFixed(1);
            }

            panel.updateStats(last, diff, bmi, d.target, percent);
            panel.updateMissions(listKal[m1Idx], list30[m2Idx], checks[id].ex1, checks[id].ex2);
            panel.setSetupValues(d.height, d.target);

            // Handle mandatory day indicators
            const isMandatoryDay = (!d.first || d.step % 7 === 0);
            const win = panel.shadowRoot.getElementById('weight-in');
            if (win) {
                win.placeholder = isMandatoryDay ? "체중(필수! ⚠️)" : "체중(kg)";
                win.style.borderColor = isMandatoryDay ? "var(--accent-pink)" : "var(--border-soft)";
            }
            
            updatePawn(id);
        } catch(e) { console.error("UI Update Error for " + id, e); }
    });
    updateChart();
}

function updatePawn(id) {
    const d = gameData[id];
    const idx = (d.step - 1) % 40 + 1;
    const cell = document.getElementById(`cell-${idx}`);
    if (!cell) return;
    const pawn = document.getElementById(`${id}-pawn`);
    const frame = document.getElementById('board-frame');
    
    const frameRect = frame.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    const pawnSize = pawn.offsetWidth;
    const offset = (id === 'p') ? -(pawnSize/4) : (pawnSize/4);
    
    pawn.style.left = (cellRect.left - frameRect.left + cellRect.width/2 - pawnSize/2 + offset) + "px";
    pawn.style.top = (cellRect.top - frameRect.top + cellRect.height/2 - pawnSize/2) + "px";
    
    const activeClass = (id === 'p') ? 'active-p' : 'active-w';
    document.querySelectorAll('.cell').forEach(c => c.classList.remove(activeClass));
    cell.classList.add(activeClass);
}

window.toggle = function(id, ex) { checks[id][ex] = !checks[id][ex]; updateUI(); }

function playBounceSound(id) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        if (id === 'p') { osc.type = 'sine'; osc.frequency.setValueAtTime(200, ctx.currentTime); osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1); }
        else { osc.type = 'triangle'; osc.frequency.setValueAtTime(600, ctx.currentTime); osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05); }
        gain.gain.setValueAtTime(0.1, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.3);
    } catch(e) {}
}

window.move = function(id) {
    const d = gameData[id];
    const panel = document.getElementById(`panel-${id}`);
    const win = panel.shadowRoot.getElementById('weight-in');
    const extraIn = document.getElementById(`${id}-extra`);
    const isMandatoryDay = (!d.first || d.step % 7 === 0);
    
    if (!checks[id].ex1 || !checks[id].ex2) return alert("오늘의 미션을 먼저 완료해 주세요! 🐾");
    if (isMandatoryDay && !win.value) return alert(`Day ${d.step}은 체중 기록 필수 날입니다! 🐻`);
    
    let weightVal = win.value ? parseFloat(win.value) : (d.history.length > 0 ? d.history[d.history.length-1].w : d.first);
    if(!d.first) d.first = weightVal;
    
    if (id === 'w' && !d.pw) {
        const pwEl = panel.shadowRoot.getElementById('pw-set');
        if (pwEl && pwEl.value) d.pw = pwEl.value;
    }

    d.history.push({ d: d.step, w: weightVal, extra: extraIn.value || "" });
    
    const pawn = document.getElementById(`${id}-pawn`);
    pawn.classList.add('jump'); 
    setTimeout(() => pawn.classList.remove('jump'), 600);
    playBounceSound(id);

    d.step++;
    d.currentMissions = [Math.floor(Math.random() * listKal.length), Math.floor(Math.random() * list30.length)];
    
    checks[id] = {ex1:false, ex2:false}; win.value = ""; extraIn.value = "";
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameData));
    
    updateUI();

    const boardIdx = (d.step - 1) % 40 + 1;
    if ([5, 10, 15, 20, 25, 30, 35].includes(boardIdx)) {
        setTimeout(() => alert(`🎊 이벤트 칸(${boardIdx}번) 도착! 🎊\n\n${events[Math.floor(Math.random() * events.length)]}`), 700);
    }
}

window.showSecretLog = function() {
    if (gameData.w.pw && prompt("현지 비밀번호:") !== gameData.w.pw) return alert("비밀번호가 틀렸습니다.");
    const log = gameData.w.history.map(h => `[Day ${h.d}] ${h.w}kg | ${h.extra || '-'}`).join('\n');
    alert(log || "기록이 없습니다.");
}

window.resetPlayer = function(id) {
    if (id === 'w' && gameData.w.pw && prompt("삭제 비밀번호:") !== gameData.w.pw) return alert("비밀번호가 틀렸습니다.");
    if (confirm("정말 모든 데이터를 초기화할까요? 데이터가 복구되지 않습니다.")) { 
        gameData[id] = JSON.parse(JSON.stringify(defaultData[id])); 
        localStorage.setItem(STORAGE_KEY, JSON.stringify(gameData)); 
        location.reload(); 
    }
}

window.exportData = function() {
    const blob = new Blob([JSON.stringify(gameData)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `diet_marble_backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
}

window.importData = function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if (confirm("데이터를 불러오시겠습니까?")) { 
                gameData = data; localStorage.setItem(STORAGE_KEY, JSON.stringify(gameData)); location.reload(); 
            }
        } catch(e) { alert("잘못된 파일입니다."); }
    };
    reader.readAsText(file);
}

function initChart() {
    const ctx = document.getElementById('weightChart').getContext('2d');
    weightChart = new Chart(ctx, {
        type: 'line',
        data: { labels: [], datasets: [
            { label: '양철현', data: [], borderColor: '#ffd166', backgroundColor: 'rgba(255,209,102,0.1)', tension: 0.4, pointRadius: 3 },
            { label: '이현지', data: [], borderColor: '#4ecbb4', backgroundColor: 'rgba(78,203,180,0.1)', tension: 0.4, pointRadius: 3 }
        ]},
        options: {
            responsive: true, maintainAspectRatio: false,
            layout: { padding: { bottom: 10 } },
            plugins: { legend: { display: false } },
            scales: {
                x: { display: true, grid: { display: false }, ticks: { font: { size: 9 }, color: '#8a7070', autoSkip: false, padding: 5 } },
                y: { display: true, ticks: { font: { size: 9 }, color: '#8a7070' } }
            }
        }
    });
}

function updateChart() {
    if(!weightChart) return;
    const allDays = Array.from(new Set([...gameData.p.history.map(h => h.d), ...gameData.w.history.map(h => h.d)])).sort((a, b) => a - b);
    if (allDays.length === 0) { weightChart.data.labels = ["Day 1"]; weightChart.data.datasets[0].data = []; weightChart.data.datasets[1].data = []; }
    else {
        weightChart.data.labels = allDays.map(d => "D" + d);
        weightChart.data.datasets[0].data = allDays.map(day => { const log = gameData.p.history.find(h => h.d === day); return log ? (log.w - gameData.p.first).toFixed(1) : null; });
        weightChart.data.datasets[1].data = allDays.map(day => { const log = gameData.w.history.find(h => h.d === day); return log ? (log.w - gameData.w.first).toFixed(1) : null; });
    }
    weightChart.update();
}

(function init() {
    const board = document.getElementById('board');
    const cells = [];
    for(let c=1; c<=11; c++) cells.push({r:1, c:c});
    for(let r=2; r<=11; r++) cells.push({r:r, c:11});
    for(let c=10; c>=1; c--) cells.push({r:11, c:c});
    for(let r=10; r>=2; r--) cells.push({r:r, c:1});

    cells.forEach((pos, i) => {
        const dayNum = i + 1;
        const c = document.createElement('div');
        c.className = 'cell'; c.id = `cell-${dayNum}`;
        if ([5, 10, 15, 20, 25, 30, 35].includes(dayNum)) c.classList.add('event-cell');
        c.style.gridRow = pos.r; c.style.gridColumn = pos.c;
        c.textContent = dayNum;
        c.onclick = () => showDayLog(dayNum);
        board.appendChild(c);
    });
    
    initChart();
    
    // Wait for custom elements to be ready
    customElements.whenDefined('player-panel').then(() => {
        updateUI();
    });

    window.onresize = () => { updatePawn('p'); updatePawn('w'); };
    setTimeout(() => { updatePawn('p'); updatePawn('w'); }, 500);
})();
