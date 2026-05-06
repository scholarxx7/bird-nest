
/* ========================
   MONTH DATA
======================== */
const months = [
  {
    num: 1, icon: "🌟", title: "Month 1 — First Breath",
    date: "May – June 2025", tag: "Newborn Magic",
    message: "She had never seen the world, and yet the world had never been more beautiful. Those first weeks were a blur of midnight feeds, whispered lullabies, and the realization that we would willingly give up every hour of sleep for the rest of our lives just to watch her chest rise and fall.",
    emojis: ["🍼", "😴", "🌙", "🤍"],
    photos: ["img/img-p (8).jpeg", "img/img-p (1).jpeg"]
  },
  {
    num: 2, icon: "😊", title: "Month 2 — First Smile",
    date: "June – July 2025", tag: "The Smile That Stole Everything",
    message: "Then, one quiet morning, she smiled at us. Not a reflex. A real, eyes-crinkling, entire-face-involved smile. Mama ran to get Papa. Papa ran to get his phone. And nobody could explain why both of them were crying over something so small — yet so impossibly big.",
    emojis: ["😊", "☀️", "💛", "📸"],
    photos: ["img/img-p (2).jpeg", "img/img-p (5).jpeg"]
  },
  {
    num: 3, icon: "🗣️", title: "Month 3 — Little Talker",
    date: "July – August 2025", tag: "Conversations Begin",
    message: "She had opinions now. Strong ones. She would coo at the ceiling fan, debate the morning light coming through the window, and narrate extended monologues to her own tiny hands. We didn't understand a word. We were utterly captivated.",
    emojis: ["🗣️", "🌀", "💬", "🌞"],
    photos: ["img/img-p (3).jpeg"]
  },
  {
    num: 4, icon: "🙃", title: "Month 4 — Holding On",
    date: "August – September 2025", tag: "She Found Her Grip",
    message: "Those fingers — the ones we had counted seventeen times in the delivery room — reached out and grabbed our pinky with a strength that was frankly unreasonable for someone her size. She held on. She still does. We hope she always will.",
    emojis: ["🖐️", "💞", "🌿", "🎶"],
    photos: []
  },
  {
    num: 5, icon: "🙈", title: "Month 5 — Rolling Wonder",
    date: "September – October 2025", tag: "On the Move",
    message: "She discovered she could roll. Which meant we discovered we could no longer look away for even three seconds. The rug. The edge of the mat. The mystery of the other side. Everything was a destination now. Our hearts were already learning to let go, just a little.",
    emojis: ["🔄", "🛼", "😲", "🌸"],
    photos: []
  },
  {
    num: 6, icon: "🍎", title: "Month 6 — First Tastes",
    date: "October – November 2025", tag: "The Foodie Awakens",
    message: "The first spoonful of mashed banana was met with an expression of profound betrayal. The second spoonful with cautious curiosity. By the third, she was leaning in with her mouth open like a tiny, enthusiastic bird. We laughed until we couldn't breathe. She has loved eating ever since.",
    emojis: ["🍌", "🥄", "😋", "🍊"],
    photos: []
  },
  {
    num: 7, icon: "🤸", title: "Month 7 — Sitting Up",
    date: "November – December 2025", tag: "Queen of Her Throne",
    message: "She sat up on her own for the first time, looked around at the world from this new, magnificent vantage point, and wore the expression of a queen surveying her kingdom. We sat beside her and felt, absurdly, like proud subjects. It was the first of many times she would make us feel that way.",
    emojis: ["🪑", "👑", "🌍", "✨"],
    photos: ["img/img-p (4).jpeg"]
  },
  {
    num: 8, icon: "🎁", title: "Month 8 — First Winter",
    date: "December 2025 – January 2026", tag: "Wrapped in Warmth",
    message: "Her first winter. Tiny woolen socks. A hat that kept sliding over her eyes. The smell of warm chai in the house and festive music drifting in from outside. She looked at the fairy lights and went so perfectly still — as though the world had offered her a gift, and she was quietly, gratefully accepting it.",
    emojis: ["🧤", "❄️", "🌟", "☕"],
    photos: ["img/img-p (7).jpeg"]
  },
  {
    num: 9, icon: "🧩", title: "Month 9 — The Explorer",
    date: "January – February 2026", tag: "Curiosity in Motion",
    message: "She crawled. She opened cabinets. She discovered that tupperware makes a magnificent sound when thrown on the kitchen floor, and she conducted this experiment forty-seven times to be sure. We baby-proofed everything. She found a way around it anyway. We were not surprised — not even a little.",
    emojis: ["🔍", "🏠", "🧸", "💪"],
    photos: []
  },
  {
    num: 10, icon: "👋", title: "Month 10 — Waving Hello",
    date: "February – March 2026", tag: "Social Butterfly",
    message: "She learned to wave. Everybody got one. The dog. The neighbor. The ceiling. The sofa. She'd wave at strangers in the market and they would stop, completely undone, and wave back with the biggest smiles on their faces. She has always known how to make people feel seen.",
    emojis: ["👋", "😍", "🌍", "💝"],
    photos: ["img/img-p (6).jpeg"]
  },
  {
    num: 11, icon: "🚶", title: "Month 11 — First Steps",
    date: "March – April 2026", tag: "She Walked Into Our Hearts",
    message: "Two steps. That's how many it took. Two unsteady, determined, heart-stopping steps before she grabbed the sofa edge and grinned at us like she had just conquered a continent. She had. She had conquered ours, entirely and irrevocably, a long time ago.",
    emojis: ["👣", "🎯", "💪", "🌈"],
    photos: []
  },
  {
    num: 12, icon: "🎂", title: "Month 12 — One Year Old!",
    date: "April – May 2026", tag: "365 Days of Pure Love",
    message: "A year. 365 mornings of watching you wake up. 365 nights of tucking you in. 365 small, ordinary, extraordinarily precious moments that we will spend the rest of our lives being grateful for. Happy Birthday, Aaradhya. You have made us the luckiest people alive.",
    emojis: ["🎂", "🎈", "💕", "👑"],
    photos: []
  }
];

/* ========================
   RENDER TIMELINE
======================== */
function renderTimeline() {
  const grid = document.getElementById('timeline-grid');
  grid.innerHTML = '';
  months.forEach((m, i) => {
    const delay = (i % 2) * 100;
    const aosAnim = i % 2 === 0 ? 'fade-right' : 'fade-left';
    const hasPhotos = m.photos && m.photos.length > 0;

    // Build photo gallery HTML
    let photoHTML = '';
    if (hasPhotos) {
      const [featured, ...rest] = m.photos;
      const thumbsHTML = rest.length > 0
        ? `<div class="month-photo-thumbs">
            ${rest.map(p => `
              <div class="month-photo-thumb" onclick="openLightbox('${p}')">
                <img src="${p}" alt="${m.title}" loading="lazy" />
                <div class="month-photo-overlay"><span>🔍</span></div>
              </div>`).join('')}
           </div>`
        : '';
      photoHTML = `
        <div class="month-photo-section">
          <div class="month-photo-featured" onclick="openLightbox('${featured}')">
            <img src="${featured}" alt="${m.title}" loading="lazy" />
            <div class="month-photo-overlay"><span>🔍</span></div>
          </div>
          ${thumbsHTML}
        </div>`;
    }

    // Emoji strip
    const emojiStrip = `<div class="month-emoji-strip">
      ${m.emojis.map(e => `<span class="month-emoji-chip">${e}</span>`).join('')}
    </div>`;

    // Emoji placeholder grid (for cards without photos)
    const emojiGrid = !hasPhotos ? `<div class="month-images">
      ${m.emojis.map(e => `<div class="month-img-box">${e}</div>`).join('')}
    </div>` : '';

    grid.innerHTML += `
      <div class="month-card ${hasPhotos ? 'has-photo' : ''}" data-num="${m.num}" data-aos="${aosAnim}" data-aos-delay="${delay}">
        <div class="month-header">
          <div class="month-icon">${m.icon}</div>
          <div class="month-title-block">
            <h3>${m.title}</h3>
            <span class="month-date">${m.date}</span>
          </div>
        </div>
        ${hasPhotos ? photoHTML + emojiStrip : emojiGrid}
        <p class="month-message">"${m.message}"</p>
        <span class="month-tag">${m.tag}</span>
      </div>`;
  });
  // Re-init AOS for new elements
  AOS.refresh();
}

/* ========================
   LIGHTBOX
======================== */
function openLightbox(src) {
  let lb = document.getElementById('photo-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'photo-lightbox';
    lb.innerHTML = `
      <div class="lb-backdrop"></div>
      <div class="lb-content">
        <button class="lb-close" onclick="closeLightbox()">✕</button>
        <img class="lb-img" id="lb-img" src="" alt="Aaradhya's photo" />
      </div>`;
    document.body.appendChild(lb);
    lb.querySelector('.lb-backdrop').addEventListener('click', closeLightbox);
  }
  document.getElementById('lb-img').src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('photo-lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
}

/* ========================
   BALLOONS
======================== */
const balloonEmojis = ['🎈','🎀','🎊','🎁','🌸','💕','⭐','🌟','🎉'];
function createBalloons() {
  const layer = document.getElementById('balloon-layer');
  layer.innerHTML = '';
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.textContent = balloonEmojis[i % balloonEmojis.length];
    b.style.left = `${Math.random() * 90 + 5}%`;
    b.style.top  = `${Math.random() * 75 + 10}%`;
    b.style.animationDuration = `${3 + Math.random() * 4}s`;
    b.style.animationDelay   = `${Math.random() * 3}s`;
    b.addEventListener('click', () => popBalloon(b));
    layer.appendChild(b);
  }
}
function popBalloon(el) {
  el.classList.add('popped');
  showToast(`${el.textContent} Pop! 🎉`);
  setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, 350);
}

/* ========================
   FLOATING HEARTS
======================== */
function createHearts() {
  const container = document.getElementById('hero-hearts');
  const hearts = ['💕','🌸','✨','💗','🎀','⭐'];
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'h-heart';
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    h.style.left = `${Math.random() * 100}%`;
    h.style.bottom = '-5%';
    h.style.animationDuration = `${5 + Math.random() * 5}s`;
    h.style.animationDelay = '0s';
    container.appendChild(h);
    setTimeout(() => { if (h.parentNode) h.parentNode.removeChild(h); }, 12000);
  }, 1200);
}

/* ========================
   SPARKLES (global BG)
======================== */
function createSparkles() {
  const container = document.getElementById('sparkle-container');
  const colors = ['#f9a8c9','#d4b8e0','#ffcba4','#ffffff','#e1bee7'];
  for (let i = 0; i < 25; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    const size = 4 + Math.random() * 10;
    s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${8+Math.random()*10}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(s);
  }
}

/* ========================
   BLESSINGS (localStorage)
======================== */
let selectedEmoji = '🌸';

function initEmojiPicker() {
  document.querySelectorAll('.emoji-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.emoji-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedEmoji = btn.dataset.emoji;
    });
  });
}

function loadBlessings() {
  const stored = JSON.parse(localStorage.getItem('aaradhya_blessings') || '[]');
  const wall = document.getElementById('blessings-wall');
  const noB  = document.getElementById('no-blessings');
  if (stored.length === 0) { noB.style.display = 'block'; return; }
  noB.style.display = 'none';
  wall.innerHTML = '';
  stored.slice().reverse().forEach(b => {
    wall.insertAdjacentHTML('beforeend', createBlessingCard(b));
  });
}

function createBlessingCard(b) {
  return `
    <div class="blessing-card">
      <div class="blessing-emoji">${b.emoji}</div>
      <div class="blessing-name">${escapeHtml(b.name)} ${b.rel ? '· <span style="font-weight:400;color:var(--text-light)">' + escapeHtml(b.rel) + '</span>' : ''}</div>
      <div class="blessing-msg">${escapeHtml(b.msg)}</div>
      <div class="blessing-time">${b.time}</div>
    </div>`;
}

function sendBlessing() {
  const name = document.getElementById('bl-name').value.trim();
  const rel  = document.getElementById('bl-rel').value.trim();
  const msg  = document.getElementById('bl-msg').value.trim();
  if (!name) { showToast('Please enter your name 🌸'); return; }
  if (!msg)  { showToast('Please write your blessing 💕'); return; }

  const blessing = {
    name, rel, msg, emoji: selectedEmoji,
    time: new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })
  };
  const stored = JSON.parse(localStorage.getItem('aaradhya_blessings') || '[]');
  stored.push(blessing);
  localStorage.setItem('aaradhya_blessings', JSON.stringify(stored));

  // Animate new card
  const wall = document.getElementById('blessings-wall');
  document.getElementById('no-blessings').style.display = 'none';
  const div = document.createElement('div');
  div.innerHTML = createBlessingCard(blessing);
  wall.insertBefore(div.firstElementChild, wall.firstChild);

  // Reset
  document.getElementById('bl-name').value = '';
  document.getElementById('bl-rel').value = '';
  document.getElementById('bl-msg').value = '';
  showToast('Your blessing has been sent! 💕');
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ========================
   RSVP MODAL
======================== */
function openModal()  { document.getElementById('rsvp-modal').classList.add('open'); }
function closeModal() { document.getElementById('rsvp-modal').classList.remove('open'); }
document.getElementById('rsvp-modal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});
function submitRSVP() {
  const name = document.getElementById('rsvp-name').value.trim();
  if (!name) { showToast('Please enter your name 😊'); return; }
  const att = document.getElementById('rsvp-attending').value;
  if (!att) { showToast('Please select your attendance 💕'); return; }

  document.getElementById('modal-content').innerHTML = `
    <div class="modal-success">
      <div class="check">${att === 'yes' ? '🎉' : att === 'maybe' ? '🤔' : '💐'}</div>
      <h3 style="font-family:Pacifico,cursive;color:var(--pink-deep);font-size:1.4rem;margin-bottom:0.5rem">
        ${att === 'yes' ? "See you there!" : att === 'maybe' ? "We hope to see you!" : "We'll miss you!"}
      </h3>
      <p>${att === 'yes' ? `Thank you, ${name}! We can't wait to celebrate with you. 🌸` : att === 'maybe' ? `${name}, fingers crossed! 🤞` : `Thank you, ${name}. Your love means the world to us 💕`}</p>
      <button class="modal-submit" style="margin-top:1.5rem" onclick="closeModal()">Close</button>
    </div>`;

  showToast('RSVP received! Thank you 🎉');
}

/* ========================
   MUSIC (Web Audio — soft lullaby tone)
======================== */
let audioCtx = null;
let musicNodes = [];
let musicPlaying = false;

function createLullaby() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const notes = [261.6, 293.7, 329.6, 349.2, 392.0, 440.0, 493.9, 523.3];
  const pattern = [0,2,4,2,0,4,2,5,4,2,0,2];

  function playNote(freq, startTime, duration) {
    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.07, startTime + 0.05);
    gain.gain.linearRampToValueAtTime(0, startTime + duration - 0.05);
    osc.start(startTime);
    osc.stop(startTime + duration);
    musicNodes.push(osc);
  }

  function scheduleLoop() {
    if (!musicPlaying) return;
    const now = audioCtx.currentTime;
    const beat = 0.5;
    pattern.forEach((noteIdx, i) => {
      playNote(notes[noteIdx], now + i * beat, beat * 0.85);
    });
    setTimeout(scheduleLoop, pattern.length * beat * 1000);
  }
  scheduleLoop();
}

function toggleMusic() {
  const btn = document.getElementById('music-btn');
  if (!musicPlaying) {
    musicPlaying = true;
    createLullaby();
    btn.textContent = '🔇';
    btn.classList.remove('muted');
    showToast('🎵 Playing lullaby…');
  } else {
    musicPlaying = false;
    musicNodes.forEach(n => { try { n.stop(); } catch(e){} });
    musicNodes = [];
    btn.textContent = '🎵';
    btn.classList.add('muted');
    showToast('🔇 Music paused');
  }
}

/* ========================
   TOAST
======================== */
function showToast(msg, duration = 2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

/* ========================
   SCROLL PROGRESS & NAV
======================== */
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress-bar').style.width = `${(scrollTop / docHeight) * 100}%`;

  const nav = document.getElementById('nav');
  if (scrollTop > 200) nav.classList.add('show'); else nav.classList.remove('show');

  // Active nav
  const sections = ['hero','birth','timeline','blessings','invite'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) current = id;
  });
  document.querySelectorAll('#nav a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

/* ========================
   BIRTH STORY SWIPER
======================== */
function initSwiper() {
  new Swiper('.birth-swiper', {
    loop: true, autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    effect: 'slide', speed: 800,
  });
}

/* ========================
   INIT
======================== */
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic', offset: 80 });
  renderTimeline();
  createBalloons();
  createHearts();
  createSparkles();
  initSwiper();
  initEmojiPicker();
  loadBlessings();

  // Pre-load some sample blessings if none exist
  const stored = JSON.parse(localStorage.getItem('aaradhya_blessings') || '[]');
  if (stored.length === 0) {
    const samples = [
      { name: 'Nani Ji', rel: 'Grandmother', msg: 'My dearest Aaradhya, you are the answer to every prayer I ever whispered. May you always shine as brightly as you do today. You are the light of our entire family. Happy Birthday, meri jaan!', emoji: '💕', time: '7 May 2026' },
      { name: 'Rahul Chachu', rel: 'Uncle', msg: 'One whole year of watching you conquer the world one tiny step at a time! May you grow up to be kind, fearless, and always curious. We love you more than words, Aaradhya! 🌟', emoji: '⭐', time: '7 May 2026' },
      { name: 'Priya Didi', rel: 'Family Friend', msg: 'Happy Birthday to the most beautiful little soul who walked into all our lives and made them infinitely better. May every day of your life be as magical as you are! 🌸', emoji: '🌸', time: '7 May 2026' }
    ];
    localStorage.setItem('aaradhya_blessings', JSON.stringify(samples));
    loadBlessings();
  }
});
