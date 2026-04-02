/* ============================================================
   SNEHA'S BIRTHDAY WEBSITE — script.js
   Complete Interactive Logic
   ============================================================ */

'use strict';

/* ============================================================
   ★ CUSTOMIZE ALL YOUR CONTENT HERE ★
   ============================================================ */

// Birthday date — April 21 of the current year
const year = new Date().getFullYear();

const BIRTHDAY = new Date(year, 3, 21);
const JOURNEY_START = new Date(year, 3, 1);
// Secret word to unlock the hidden section
const SECRET_WORD = 'sneha'; // Change this to any word you like

// Secret message revealed after entering the word
const SECRET_MESSAGE = `Chalo khoj toh liyaa... I hope mere madad ke bina khoja hai tumne.. Hehe.. Bytheway this special thing or stuff was done to just tell you that, I value you the most 😒 hehe.. Waise ek aur chiz... Also to tell you that I've thought of your gift... Hehehe take virtual kissi from me... 😽`;

// Final birthday message (shown on April 21)
const FINAL_MESSAGE = `Today, the whole universe pauses  just for a moment  to celebrate the fact that you exist. Twenty days of memories, twenty pieces of love, all leading here. To you. Happy Birthday, Sneha. May this year be the one that changes everything  in the most beautiful way imaginable. 🎂✨`;

// The emotional letter (full text)
const LETTER_TEXT = `Hey baby, 
Can i call you baby? Yes ofc i can...
 You reside in my heart yarr...
  I can call you whatever I want huhh... Hehe.. So.. This letter I'm writing is just to let you know that this year,
 or every other year which is gonna come and I'm gonna see, 
 I would love you more harder in that... You mean a whole world to me, with you everything feels so complete like see the thing is which I love the most about ourselves is eating. We eat a lot... People say na.. "People who eats together stay together" So that's us... We'd eat and we'd always stay together...
 I love you till eternity sneha till eternity... And ik nowadays I'm being very much frank and lethal with you... But yeah you've only unlocked this character.. I love you a lot 🫶`;

// ── 20-Day data ─────────────────────────────────────────────
// Replace image paths with your own images in assets/images/
// Replace messages with personal ones
const DAYS = [
  { image: 'assets/images/day01.jpeg', message: 'Day 1 — The journey begins. Twenty days of love, one memory at a time. This is all for you, Sneha.' },
  { image: 'assets/images/day02.jpeg', message: 'Day 2 — Remember this moment? You were smiling like you had no idea how beautiful you looked. Classic you.' },
  { image: 'assets/images/day03.jpeg', message: 'Day 3 — Some people make ordinary days feel special. You are one of those people. You\'ve always been.' },
  { image: 'assets/images/day04.jpeg', message: 'Day 4 — The world has a way of being kinder when you\'re in it. I\'m sure the sun would agree.' },
  { image: 'assets/images/day05.jpeg', message: 'Day 5 — Every story worth telling has someone like you at its heart — brave, soft, and completely real.' },
  { image: 'assets/images/day06.jpeg', message: 'Day 6 — Six days in, and the truth is already clear: some people are impossible not to adore.' },
  { image: 'assets/images/day07.jpeg', message: 'Day 7 — One week of counting. One week of realizing how lucky the world is to have you in it.' },
  { image: 'assets/images/day08.jpeg', message: 'Day 8 — There\'s something about the way you carry your kindness — quietly, without fanfare. It\'s everything.' },
  { image: 'assets/images/day09.jpeg', message: 'Day 9 — You\'ve never needed a spotlight. You are the light.' },
  { image: 'assets/images/day10.jpeg', message: 'Day 10 — Halfway there. Ten memories down, ten more to go. You\'re worth every single one.' },
  { image: 'assets/images/day11.jpeg', message: 'Day 11 — Some chapters begin without warning. The best ones start with a smile like yours.' },
  { image: 'assets/images/day12.jpeg', message: 'Day 12 — Twelve days of thinking about what makes you, you. The list keeps growing.' },
  { image: 'assets/images/day13.jpeg', message: 'Day 13 — Lucky thirteen. And yes — knowing you is exactly that. Lucky.' },
  { image: 'assets/images/day14.jpeg', message: 'Day 14 — Two weeks in. The countdown is getting real. So is everything I want to say to you.' },
  { image: 'assets/images/day15.jpeg', message: 'Day 15 — You have this rare quality: you make people feel like they matter. Do you know how precious that is?' },
  { image: 'assets/images/day16.jpeg', message: 'Day 16 — Five days to go. The anticipation is almost unbearable. Almost.' },
  { image: 'assets/images/day17.jpeg', message: 'Day 17 — Almost there. The world is preparing something special for someone very special.' },
  { image: 'assets/images/day18.jpeg', message: 'Day 18 — Three more days. The story is almost at its most beautiful page.' },
  { image: 'assets/images/day19.jpeg', message: 'Day 19 — Tomorrow, it begins. The day the world pauses just for you.' },
  { image: 'assets/images/day20.jpeg', message: 'Day 20 — Here we are. On the eve of everything. Tomorrow is yours, Sneha. All of it.' },
];

// ── Quiz Questions ───────────────────────────────────────────
// Customize questions and answers about Sneha
const QUIZ = [
  {
    q: 'What is that one eatable thing which i can eat anytime, anywhere?',
    options: ['Ice Cream', 'Biryani', 'Chicken', 'Tehri'],
    correct: 3 // 0-indexed (1 = Monsoon)
  },
  {
    q: 'What is my favourite song?',
    options: ['Aari Aari', 'Aashiqana', 'Pehli Dafa', 'Tum Mile'],
    correct: 1,
  },
  {
    q: 'My favourite person?',
    options: ['Sneha', 'Sneha jii', 'Sneha cutu', 'All of the above'],
    correct: 3,
  },
  {
    q: 'Did you hold and slept beside me in the hotel room when we went to that trip?',
    options: ['yeah', 'ofc yrr', 'thik h maine kiya', 'hehe sharam aati hai mujhe'],
    correct: 1,
  },
  {
    q: 'Do you love me?',
    options: ['YEs', 'No', 'Not Sure', 'Friends hi thik h hum'],
    correct: 3,
  },
];

const QUIZ_RESULTS = {
  perfect: { emoji: '🌟', title: 'You Know Yourself!', msg: 'Chalo atleast you know yourself!' },
  good:    { emoji: '💖', title: 'Pretty Close!',           msg: 'Chee isme v galat?' },
  okay:    { emoji: '🌸', title: 'A Good Try!',             msg: 'Pata chal gya kya galat ki hogi.. pkka last question' },
};

/* ============================================================
   END OF CUSTOMIZATION SECTION
   (You don't need to edit below this line unless you want to)
   ============================================================ */

// ── State ─────────────────────────────────────────────────────
let musicPlaying = false;
let currentQuizIdx = 0;
let quizScore = 0;
let quizAnswered = false;
let letterInterval = null;
let letterCharIdx = 0;
let letterStarted = false;

// ── DOM Ready ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initPetals();
  initCountdown();
  initTodayCard();
  initGallery();
  initLetter();
  initQuiz();
  initScrollReveal();
  initFinalSection();
  setupThemeToggle();
  setupMusicToggle();
  applyScrollRevealOnLoad();
});

/* ============================================================
   PARTICLES
============================================================ */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize() {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((w * h) / 14000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x:  Math.random() * w,
        y:  Math.random() * h,
        r:  Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.5 ? '#e86fa0' : '#c76bd6',
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener('resize', () => { resize(); createParticles(); });
}

/* ============================================================
   FALLING PETALS (Hero)
============================================================ */
function initPetals() {
  const container = document.getElementById('heroPetals');
  const emojis = ['🌸', '🌺', '✿', '❀', '🌷'];
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${6 + Math.random() * 8}s`;
    petal.style.animationDelay = `${Math.random() * 10}s`;
    petal.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;
    container.appendChild(petal);
  }
}

/* ============================================================
   COUNTDOWN TIMER
============================================================ */
function initCountdown() {
  function update() {
    const now  = new Date();
    const diff = BIRTHDAY - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent  = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent  = '00';
      document.getElementById('cd-secs').textContent  = '00';
      document.getElementById('countdownSub').textContent = '🎂 It\'s your birthday today, Sneha! Happy Birthday! 🎂';
      return;
    }

    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs  = Math.floor((diff % (1000 * 60)) / 1000);

    setCountdownNum('cd-days',  pad(days));
    setCountdownNum('cd-hours', pad(hours));
    setCountdownNum('cd-mins',  pad(mins));
    setCountdownNum('cd-secs',  pad(secs));
  }

  update();
  setInterval(update, 1000);
}

function pad(n) { return String(n).padStart(2, '0'); }

function setCountdownNum(id, val) {
  const el = document.getElementById(id);
  if (el.textContent !== val) {
    el.style.transform = 'translateY(-8px)';
    el.style.opacity   = '0';
    setTimeout(() => {
      el.textContent     = val;
      el.style.transform = 'translateY(0)';
      el.style.opacity   = '1';
      el.style.transition = 'all 0.3s ease';
    }, 150);
  }
}

/* ============================================================
   CURRENT DATE HELPERS
============================================================ */
function getTodayDayIndex() {
  // Returns 0-19 based on how many days since JOURNEY_START
  // Returns -1 if journey hasn't started yet
  // Returns 20 if it's after the birthday
  const now   = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(JOURNEY_START.getFullYear(), JOURNEY_START.getMonth(), JOURNEY_START.getDate());
  const diff  = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  return diff; // 0 = day 1, 19 = day 20
}

function isBirthday() {
  const now = new Date();
  return now.getFullYear() === BIRTHDAY.getFullYear() &&
         now.getMonth()    === BIRTHDAY.getMonth()    &&
         now.getDate()     === BIRTHDAY.getDate();
}

function isBirthdayOrAfter() {
  const now   = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const bday  = new Date(BIRTHDAY.getFullYear(), BIRTHDAY.getMonth(), BIRTHDAY.getDate());
  return today >= bday;
}

/* ============================================================
   TODAY'S MEMORY CARD
============================================================ */
function initTodayCard() {
  const card    = document.getElementById('todayCard');
  const dayIdx  = getTodayDayIndex(); // 0-based

  if (dayIdx < 0) {
    // Journey hasn't started
    card.innerHTML = `
      <div class="today-locked">
        <div class="lock-icon">🔮</div>
        <h3>The Journey Hasn't Begun Yet</h3>
        <p>Your 20-day journey starts on April 1st.<br>Come back then — something beautiful awaits.</p>
      </div>`;
    return;
  }

  if (dayIdx >= DAYS.length && !isBirthdayOrAfter()) {
    card.innerHTML = `
      <div class="today-locked">
        <div class="lock-icon">⏳</div>
        <h3>All 20 Days Complete</h3>
        <p>The birthday arrives tomorrow. Every memory has been unlocked.<br>Be ready for the final surprise. 🌸</p>
      </div>`;
    return;
  }

  if (isBirthdayOrAfter() && dayIdx >= DAYS.length) {
    // Use last day's image and message
    renderTodayCard(card, DAYS.length - 1);
    return;
  }

  renderTodayCard(card, Math.min(dayIdx, DAYS.length - 1));
}

function renderTodayCard(card, idx) {
  const day = DAYS[idx];
  card.innerHTML = `
    <div class="today-img-wrap">
      <img class="today-img" src="${day.image}" alt="Memory for Day ${idx + 1}"
           onerror="this.src='assets/images/placeholder.jpg'"/>
      <div class="today-day-badge">Day ${idx + 1} of 20</div>
    </div>
    <div class="today-msg-wrap">
      <p class="today-msg">"${day.message}"</p>
    </div>`;
}

/* ============================================================
   MEMORY GALLERY
============================================================ */
function initGallery() {
  const grid   = document.getElementById('galleryGrid');
  const dayIdx = getTodayDayIndex(); // days elapsed since start (0-based)
  const maxUnlocked = isBirthdayOrAfter() ? DAYS.length : Math.min(dayIdx + 1, DAYS.length);

  DAYS.forEach((day, i) => {
    const unlocked = i < maxUnlocked;
    const item = document.createElement('div');
    item.className = `gallery-item${unlocked ? '' : ' locked'}`;

    if (unlocked) {
      item.innerHTML = `
        <img class="gallery-img" src="${day.image}" alt="Day ${i + 1}"
             onerror="this.src='assets/images/placeholder.jpg'"/>
        <div class="gallery-overlay">
          <div class="gallery-overlay-text">Day ${i + 1} — Click to view</div>
        </div>`;
      item.addEventListener('click', () => openModal(i));
    } else {
      item.innerHTML = `
        <img class="gallery-img" src="${day.image}" alt="Locked"
             onerror="this.src='assets/images/placeholder.jpg'"/>
        <div class="gallery-lock-overlay">
          <div class="gallery-lock-icon">🔒</div>
          <div class="gallery-day-num">Day ${i + 1}</div>
        </div>`;
    }

    grid.appendChild(item);
  });
}

/* ============================================================
   GALLERY MODAL
============================================================ */
function openModal(idx) {
  const day     = DAYS[idx];
  const overlay = document.getElementById('modalOverlay');
  document.getElementById('modalImg').src  = day.image;
  document.getElementById('modalImg').onerror = function(){ this.src='assets/images/placeholder.jpg'; };
  document.getElementById('modalMsg').textContent  = `"${day.message}"`;
  document.getElementById('modalDay').textContent  = `Day ${idx + 1} of 20`;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

/* ============================================================
   TYPING LETTER
============================================================ */
function initLetter() {
  const body = document.getElementById('letterBody');

  // Use Intersection Observer to start typing when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !letterStarted) {
        letterStarted = true;
        typeWriter(body, LETTER_TEXT, 22);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(document.getElementById('letter'));
}

function typeWriter(el, text, speed) {
  // Convert newlines to <br> after typing
  const chars = text.split('');
  let idx = 0;
  const cursor = document.createElement('span');
  cursor.className = 'letter-cursor';
  el.appendChild(cursor);

  function tick() {
    if (idx < chars.length) {
      const char = chars[idx];
      const node = document.createTextNode(char === '\n' ? '' : char);

      if (char === '\n') {
        el.insertBefore(document.createElement('br'), cursor);
        // Double newline = paragraph spacing
        if (chars[idx + 1] === '\n') {
          el.insertBefore(document.createElement('br'), cursor);
          idx++;
        }
      } else {
        el.insertBefore(node, cursor);
      }
      idx++;
      setTimeout(tick, char === '\n' ? 60 : speed);
    } else {
      // Typing done — remove cursor after 3s
      setTimeout(() => cursor.remove(), 3000);
    }
  }

  tick();
}

/* ============================================================
   QUIZ
============================================================ */
function initQuiz() {
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById('quizContainer');
  const q = QUIZ[currentQuizIdx];
  const total = QUIZ.length;
  const progress = ((currentQuizIdx) / total) * 100;

  container.innerHTML = `
    <div class="quiz-progress">Question ${currentQuizIdx + 1} of ${total}</div>
    <div class="quiz-progress-bar">
      <div class="quiz-progress-fill" style="width:${progress}%"></div>
    </div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" onclick="answerQuiz(${i})" id="opt-${i}">
          <span>${opt}</span>
        </button>
      `).join('')}
    </div>
    <div class="quiz-nav" id="quizNav" style="display:none;">
      <button class="btn-primary" onclick="nextQuestion()">
        <span>${currentQuizIdx < QUIZ.length - 1 ? 'Next Question →' : 'See Results 🎉'}</span>
      </button>
    </div>`;
  quizAnswered = false;
}

function answerQuiz(selectedIdx) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = QUIZ[currentQuizIdx];
  const options = document.querySelectorAll('.quiz-option');

  options.forEach((btn, i) => {
    btn.style.pointerEvents = 'none';
    if (i === q.correct) btn.classList.add('correct');
    if (i === selectedIdx && selectedIdx !== q.correct) btn.classList.add('wrong');
  });

  if (selectedIdx === q.correct) quizScore++;
  document.getElementById('quizNav').style.display = 'flex';
}

function nextQuestion() {
  currentQuizIdx++;
  if (currentQuizIdx >= QUIZ.length) {
    showQuizResult();
  } else {
    renderQuestion();
  }
}

function showQuizResult() {
  const modal   = document.getElementById('quizModal');
  const content = document.getElementById('quizResultContent');
  const pct     = quizScore / QUIZ.length;

  let result;
  if (pct === 1)     result = QUIZ_RESULTS.perfect;
  else if (pct >= 0.6) result = QUIZ_RESULTS.good;
  else               result = QUIZ_RESULTS.okay;

  content.innerHTML = `
    <div class="result-emoji">${result.emoji}</div>
    <div class="score-display">${quizScore} / ${QUIZ.length}</div>
    <div class="score-label">Correct Answers</div>
    <div class="result-title" style="margin-top:20px">${result.title}</div>
    <p class="result-msg">"${result.msg}"</p>
    <button class="btn-primary" onclick="restartQuiz()"><span>Try Again ↩</span></button>`;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuizModal() {
  document.getElementById('quizModal').classList.remove('active');
  document.body.style.overflow = '';
}

function restartQuiz() {
  currentQuizIdx = 0;
  quizScore = 0;
  closeQuizModal();
  renderQuestion();
}

/* ============================================================
   SECRET SECTION
============================================================ */
function checkSecret() {
  const input  = document.getElementById('secretInput').value.trim().toLowerCase();
  const hint   = document.getElementById('secretHint');

  if (input === SECRET_WORD.toLowerCase()) {
    document.getElementById('secretLocked').style.display   = 'none';
    document.getElementById('secretRevealed').style.display = 'flex';
    document.getElementById('secretMsg').textContent        = SECRET_MESSAGE;
  } else if (input === '') {
    hint.textContent = '✦ Type the secret word and press Unlock';
  } else {
    hint.textContent = `✦ Hmm, that's not it… Hint: it's very close to your heart 🌸`;
    const input_el = document.getElementById('secretInput');
    input_el.style.borderColor = '#eb5757';
    setTimeout(() => {
      input_el.style.borderColor = '';
      hint.textContent = '';
    }, 2000);
  }
}

// Allow Enter key in secret input
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('secretInput');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkSecret();
    });
  }
});

/* ============================================================
   FINAL BIRTHDAY SECTION (April 21)
============================================================ */
function initFinalSection() {
  if (!isBirthdayOrAfter()) return;

  const section = document.getElementById('final');
  section.style.display = 'flex';

  document.getElementById('finalMessage').innerHTML = FINAL_MESSAGE.replace(/\n/g, '<br>');

  // Auto-launch confetti on birthday
  if (isBirthday()) {
    setTimeout(launchConfetti, 1200);
  }
}

/* ============================================================
   CONFETTI
============================================================ */
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx    = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#e86fa0', '#c76bd6', '#f7c5dc', '#f0c080', '#a78bfa', '#fff'];
  const shapes = ['circle', 'rect', 'star'];

  for (let i = 0; i < 200; i++) {
    pieces.push({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height - canvas.height,
      r:     Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      vx:    (Math.random() - 0.5) * 4,
      vy:    Math.random() * 3 + 2,
      spin:  (Math.random() - 0.5) * 0.2,
      angle: Math.random() * Math.PI * 2,
      opacity: 1,
    });
  }

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    pieces.forEach((p, idx) => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);

      if (p.shape === 'circle') {
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (p.shape === 'rect') {
        ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      } else {
        drawStar(ctx, 0, 0, 5, p.r, p.r / 2);
        ctx.fill();
      }

      ctx.restore();
      p.x     += p.vx;
      p.y     += p.vy;
      p.angle += p.spin;
      if (frame > 120) p.opacity -= 0.006;
    });

    if (frame < 300) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  draw();
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
}

/* ============================================================
   SCROLL REVEAL (Intersection Observer)
============================================================ */
function initScrollReveal() {
  const targets = document.querySelectorAll('.section-inner, .glass-card');
  targets.forEach(el => {
    el.classList.add('scroll-reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

function applyScrollRevealOnLoad() {
  // Check elements already in view on load
  setTimeout(() => {
    document.querySelectorAll('.scroll-reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      }
    });
  }, 100);
}

/* ============================================================
   SMOOTH SCROLL
============================================================ */
function smoothScrollTo(selector) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ============================================================
   THEME TOGGLE
============================================================ */
function setupThemeToggle() {
  const btn  = document.getElementById('themeBtn');
  const icon = document.getElementById('themeIcon');
  const savedTheme = localStorage.getItem('sneha-theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  icon.textContent = savedTheme === 'dark' ? '☀' : '☽';

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    icon.textContent = next === 'dark' ? '☀' : '☽';
    localStorage.setItem('sneha-theme', next);
  });
}

/* ============================================================
   MUSIC TOGGLE (IMPROVED VERSION)
============================================================ */
function setupMusicToggle() {
  const btn   = document.getElementById('musicBtn');
  const icon  = document.getElementById('musicIcon');
  const audio = document.getElementById('bgMusic');

  audio.volume = 0.4;

  // Try autoplay (may fail silently)
  window.addEventListener('load', () => {
    audio.play().then(() => {
      icon.textContent = '♫';
      btn.classList.add('playing');
      musicPlaying = true;
    }).catch(() => {
      // Autoplay blocked — wait for interaction
    });
  });

  // FORCE start on first user interaction
  document.addEventListener('click', () => {
    if (!musicPlaying) {
      audio.play().then(() => {
        icon.textContent = '♫';
        btn.classList.add('playing');
        musicPlaying = true;
      }).catch(() => {});
    }
  }, { once: true });

  // Toggle button
  btn.addEventListener('click', () => {
    if (musicPlaying) {
      audio.pause();
      icon.textContent = '♪';
      btn.classList.remove('playing');
      musicPlaying = false;
    } else {
      audio.play();
      icon.textContent = '♫';
      btn.classList.add('playing');
      musicPlaying = true;
    }
  });
}
  // OPTIONAL: First interaction unlock (better UX)
  document.addEventListener('click', () => {
    audio.play().then(() => {
      audio.pause(); // just unlock
    }).catch(() => {});
  }, { once: true });
/* ============================================================
   KEYBOARD SHORTCUTS
============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeQuizModal();
  }
});

/* ============================================================
   MICRO-INTERACTIONS — Name hover sparkle
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.name-letter').forEach(letter => {
    letter.addEventListener('mouseover', () => {
      letter.style.transform    = 'translateY(-8px) scale(1.2) rotate(-5deg)';
      letter.style.transition   = 'transform 0.3s cubic-bezier(0.23,1,0.32,1)';
      letter.style.textShadow   = '0 0 30px rgba(232,111,160,0.9)';
    });
    letter.addEventListener('mouseout', () => {
      letter.style.transform  = '';
      letter.style.textShadow = '';
    });
  });
});