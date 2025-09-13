// Inicializa valores do localStorage
let days = parseInt(localStorage.getItem('daysWithoutSmoking')) || 0;
let points = parseInt(localStorage.getItem('points')) || 0;

// Histórico de ações do mês {dia: 'nosmoke' | 'smoke'}
let history = JSON.parse(localStorage.getItem('history')) || {};

const calendar = document.getElementById('calendar');
const today = new Date();
const monthDays = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
const todayDay = today.getDate(); // Dia atual do mês

// Cria calendário
for(let i=1; i<=monthDays; i++){
    let dayElem = document.createElement('div');
    dayElem.id = `dia-${i}`;
    dayElem.textContent = i;
    dayElem.classList.add('day');
    calendar.appendChild(dayElem);
}

// Atualiza calendário baseado no histórico
function updateCalendar(){
    for(let i=1; i<=monthDays; i++){
        let dayElem = document.getElementById(`dia-${i}`);
        dayElem.classList.remove('green','red');
        if(history[i] === 'nosmoke'){
            dayElem.classList.add('green');
        } else if(history[i] === 'smoke'){
            dayElem.classList.add('red');
        }
    }
}

// Animação dos stats
function animateStat(id){
    const el = document.getElementById(id);
    el.classList.add('animate');
    setTimeout(()=> el.classList.remove('animate'),200);
}

// Atualiza contagem de dias e pontos
function updateDisplay(){
    document.getElementById('days-count').textContent = days;
    document.getElementById('points-count').textContent = points;
    animateStat('days-count');
    animateStat('points-count');
    updateCalendar();
}

// Botão "Não Fumei"
document.getElementById('not-smoked').addEventListener('click', function(){
    if(history[todayDay] === 'nosmoke'){
        // desfazer
        history[todayDay] = undefined;
        days--;
        points -= 10;
    } else {
        history[todayDay] = 'nosmoke';
        days++;
        points += 10;
    }
    localStorage.setItem('daysWithoutSmoking', days);
    localStorage.setItem('points', points);
    localStorage.setItem('history', JSON.stringify(history));
    updateDisplay();
});

// Botão "Fumei"
document.getElementById('smoked').addEventListener('click', function(){
    if(history[todayDay] === 'smoke'){
        // desfazer
        history[todayDay] = undefined;
        days = Object.values(history).filter(v=>v==='nosmoke').length;
        points = days * 10;
    } else {
        history[todayDay] = 'smoke';
        // Atualiza dias e pontos contando todos os verdes
        days = Object.values(history).filter(v=>v==='nosmoke').length;
        points = days * 10;
    }
    localStorage.setItem('daysWithoutSmoking', days);
    localStorage.setItem('points', points);
    localStorage.setItem('history', JSON.stringify(history));
    updateDisplay();
});

// Inicializa display
updateDisplay();