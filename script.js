const treasureMap = [
    { q: "Which planet is known as the 'Red Planet'?", o: ["Venus", "Mars", "Jupiter", "Saturn"], a: 1, d: "Easy" },
    { q: "Who is the 'King of Bollywood'?", o: ["Salman Khan", "Shah Rukh Khan", "Akshay Kumar", "Aamir Khan"], a: 1, d: "Easy" },
    { q: "How many colors are in a rainbow?", o: ["5", "6", "7", "8"], a: 2, d: "Easy" },
    { q: "What is the capital of France?", o: ["Rome", "Berlin", "Paris", "Madrid"], a: 2, d: "Easy" },
    { q: "Which gas do plants absorb?", o: ["Oxygen", "Hydrogen", "CO2", "Nitrogen"], a: 2, d: "Easy" },
    { q: "First Indian to win an Oscar?", o: ["Satyajit Ray", "Gulzar", "Bhanu Athaiya", "A.R. Rahman"], a: 2, d: "Medium" },
    { q: "Largest organ in the human body?", o: ["Liver", "Brain", "Skin", "Heart"], a: 2, d: "Medium" },
    { q: "Scientist who discovered Penicillin?", o: ["Newton", "Einstein", "Alexander Fleming", "Pasteur"], a: 2, d: "Medium" },
    { q: "Country home to the Kangaroo?", o: ["India", "USA", "Australia", "Brazil"], a: 2, d: "Medium" },
    { q: "Currency of Japan?", o: ["Won", "Yuan", "Yen", "Dollar"], a: 2, d: "Medium" },
    { q: "Year French Revolution started?", o: ["1776", "1789", "1804", "1812"], a: 1, d: "Hard" },
    { q: "Inventor of the World Wide Web?", o: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Elon Musk"], a: 1, d: "Hard" },
    { q: "Smallest country in the world?", o: ["Monaco", "Vatican City", "Malta", "Nauru"], a: 1, d: "Hard" },
    { q: "Movie with most Filmfare awards?", o: ["Gully Boy", "Dangal", "Devdas", "Lagaan"], a: 0, d: "Hard" },
    { q: "Chemical symbol for Gold?", o: ["Ag", "Au", "Gd", "Fe"], a: 1, d: "Hard" },
    { q: "Country with three capitals?", o: ["Bolivia", "South Africa", "Chile", "Nigeria"], a: 1, d: "Super Hard" },
    { q: "Author of 'A Brief History of Time'?", o: ["Newton", "Einstein", "Stephen Hawking", "Sagan"], a: 2, d: "Super Hard" },
    { q: "Do you love me? 💖", o: ["Yes, More than words 💌", "Yes, With all my heart ❤️", "Yes, Endlessly 💞", "Yes, Till infinity ♾️"],  a: [0, 1, 2, 3], d: "Super Hard" }, // Fixed Q18 Logic
    { q: "First Indian talkie film?", o: ["Alam Ara", "Raja Harishchandra", "Kisan Kanya", "Mughal-e-Azam"], a: 0, d: "Super Hard" },
    { q: "Chemical name for Vitamin C?", o: ["Retinol", "Ascorbic Acid", "Calciferol", "Thiamine"], a: 1, d: "Super Hard" }
];

let currentIdx = 0;
let tempAns = null;
let savedAnswers = Array(20).fill(null);
let timeLimit = 15 * 60;

function startHunt() {
    renderNav();
    loadQuestion(0);
    setInterval(() => {
        let m = Math.floor(timeLimit / 60);
        let s = timeLimit % 60;
        document.getElementById('timer-box').innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
        if(timeLimit <= 0) finishExam();
        timeLimit--;
    }, 1000);
}

function loadQuestion(idx) {
    currentIdx = idx;
    tempAns = null;
    const item = treasureMap[idx];
    const mascot = document.getElementById('mascot');
    mascot.className = `love-mascot anim-${idx + 1}`;

    document.getElementById('q-number').innerText = `Task ${idx + 1}/20`;
    document.getElementById('question-text').innerText = item.q;
    const badge = document.getElementById('diff-tag');
    badge.innerText = item.d;
    badge.className = `badge ${item.d.toLowerCase().replace(' ', '')}`;

    const list = document.getElementById('options-list');
    list.innerHTML = '';
    item.o.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = `option-btn ${savedAnswers[idx] === i ? 'selected' : ''}`;
        btn.innerText = opt;
        btn.onclick = () => {
            document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            tempAns = i;
        };
        list.appendChild(btn);
    });
    renderNav();
}

function renderNav() {
    const grid = document.getElementById('nav-grid');
    grid.innerHTML = '';
    for(let i=0; i<20; i++){
        const dot = document.createElement('div');
        dot.className = `nav-dot ${i === currentIdx ? 'current' : ''} ${savedAnswers[i] !== null ? 'saved' : ''}`;
        dot.innerText = i + 1;
        dot.onclick = () => loadQuestion(i);
        grid.appendChild(dot);
    }
}

document.getElementById('save-btn').onclick = () => {
    if(tempAns !== null) {
        savedAnswers[currentIdx] = tempAns;
        document.getElementById('warning-zone').classList.add('hidden');
        renderNav();
    }
};

document.getElementById('next-btn').onclick = () => { if(currentIdx < 19) loadQuestion(currentIdx + 1); };

document.getElementById('submit-exam-btn').onclick = () => {
    const unanswered = savedAnswers.filter(a => a === null).length;
    if(unanswered > 0) {
        document.getElementById('warning-zone').classList.remove('hidden');
        alert(`You still have ${unanswered} tasks to save before finishing!`);
    } else {
        finishExam();
    }
};

// --- SCORING LOGIC FIX ---
function finishExam() {
    let score = 0;
    savedAnswers.forEach((userChoice, i) => {
        const correctKey = treasureMap[i].a;
        
        // If correctKey is an array (like in Q18), check if userChoice is inside it
        if (Array.isArray(correctKey)) {
            if (correctKey.includes(userChoice)) score++;
        } else {
            if (userChoice === correctKey) score++;
        }
    });
    document.getElementById('final-score').innerText = score;
    document.getElementById('overlay').classList.remove('hidden');
}

function openLetter() { document.getElementById('envelope').classList.add('open'); }

// --- REVIEW PAGE FIX ---
function showResults() {
    document.getElementById('overlay').classList.add('hidden');
    document.getElementById('result-page').classList.remove('hidden');
    const list = document.getElementById('review-list');
    list.innerHTML = ''; 
    treasureMap.forEach((t, i) => {
        const userChoice = savedAnswers[i];
        const correctKey = t.a;
        let isCorrect = false;
        let displayText = "";

        // Logic check for array vs single number
        if (Array.isArray(correctKey)) {
            isCorrect = correctKey.includes(userChoice);
            // For display, if it's correct, show what the user chose as the "Correct" option
            displayText = isCorrect ? t.o[userChoice] : t.o[correctKey[0]];
        } else {
            isCorrect = (userChoice === correctKey);
            displayText = t.o[correctKey];
        }

        const item = document.createElement('div');
        item.className = `res-item ${isCorrect ? 'correct' : 'wrong'}`;
        item.innerHTML = `
            <strong>Task ${i+1}:</strong> ${t.q}<br>
            <span style="color:${isCorrect ? '#00b894' : '#d63031'}">Correct: ${displayText}</span><br>
            <small>Your choice: ${userChoice !== null ? t.o[userChoice] : 'Skipped'}</small>
        `;
        list.appendChild(item);
    });
}

startHunt();