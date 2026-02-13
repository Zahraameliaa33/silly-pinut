// Self-affirmation control script
(function () {
  const circleBtn = document.getElementById('circleBtn');
  const popup = document.getElementById('popup');
  const drawerToggle = document.getElementById('drawerToggle');
  const drawer = document.getElementById('drawer');
  const drawerClose = document.getElementById('drawerClose');
  const sections = document.querySelectorAll('.word-section');

  // word banks (sample). Replace or expand as you wish.
// word banks (updated with your exact phrases)
const banks = [
  // 0 Motivation
  [
    "One day you are literally gonna be the main character architect who built the Burj Khalifa 😎",
    "You should be proud of yourself for survived another chaotic day 👊🏻😤",
    "Half-done is still infinitely better than not started, you did what you could, and thats plenty ⛅🌟",
    "Imagine being so cracked at design that people travel across the world just to look at your buildings xD",
  ],

  
  // 1 Faith & Calm
  [
    "Every 'no' you got this year was just a wait, 'I have something better' from the One who loves you most",
    "I ask Allah to grant you every single wish your heart is whispering right now, Even the ones you think are too big to ask for 🤍",
    "You are deeply loved by the One who moves the clouds and the stars.",
    "Indeed, with hardship comes ease.  (Q.S. Ash-Sharh 94:5-6)"
  ],

  // 2 Self-Care
  [
    "Drink wo'ah or your brain will turn into a dry sponge 😂",
    "If you don't pick a day to rest, your body will pick it for you, and it will be inconvenient 🫩",
    "If it wont matter in 5 years, do not spend more than 5 minutes spiraling about it.",
    "A strong and amazing soul who deserves a gold star and a cozy nap 😤⭐",
    
  ],

  [
    "Focus up, pookie, silly peanut 👺",
    "...",
    "Okay, okay, Lock in, king 😤",
    "Cooked? No, you’re cooking it 💪🏻",
    "You really ate that 😎",
    "Watching you win is my favorite hobby 🌹",
    "Burj Khalifa who? We only know Mahmoud Ashraf's towers 🏙️",
    "CEO of Aesthetic Structures ✨",
    "My duas are literally your personal bodyguard 😤",
    "I ask Allah for your success daily 🤍",
    "May your barakah be as tall as the Burj Khalifa 😂",
    "Super proud of you, ya houda 😤🫶🏻",
    "May the day/night be as amazing as you are"
  ]


];



  // Populate drawer lists
  sections.forEach((sec, idx) => {
    const ul = sec.querySelector('.word-list');
    banks[idx].forEach(word => {
      const li = document.createElement('li');
      li.textContent = word;
      li.tabIndex = 0;
      li.addEventListener('click', () => showAffirmation(word));
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showAffirmation(word); }
      });
      ul.appendChild(li);
    });

    // toggle section open/close
    const toggle = sec.querySelector('.section-toggle');
    toggle.addEventListener('click', () => {
      sec.classList.toggle('open');
      // close other sections (accordion behaviour)
      sections.forEach((s,i) => {
        if (s !== sec) s.classList.remove('open');
      });
    });
  });

 function showAffirmation(text) {
  popup.textContent = text;

  const rect = circleBtn.getBoundingClientRect();
  const appRect = document.querySelector('.app').getBoundingClientRect();

  // position **below** the circle (circle bottom + 12px offset)
  popup.style.left = (rect.left + rect.width / 2 - appRect.left) + "px";
  popup.style.top = (rect.bottom - appRect.top + 130) + "px"; // 12px below circle

  // animate
  popup.classList.remove('show');
  setTimeout(() => {
    popup.classList.add('show');
    clearTimeout(popup._hideTimer);
    popup._hideTimer = setTimeout(() => popup.classList.remove('show'), 2500);
  }, 40);
}


  // Circle click: pick random from all banks
  circleBtn.addEventListener('click', () => {
    // flatten banks
    const flat = banks.flat();
    const index = Math.floor(Math.random() * flat.length);
    showAffirmation(flat[index]);

    // small tactile feedback for supported devices
    if (navigator.vibrate) navigator.vibrate(20);
  });

  // Drawer toggle behaviour
  drawerToggle.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    drawerToggle.classList.toggle('open', open);
    drawerToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    // if opened, focus first toggle for keyboard users
    if (open) {
      const firstToggle = drawer.querySelector('.section-toggle');
      if (firstToggle) firstToggle.focus();
    }
  });

  drawerClose.addEventListener('click', () => {
    drawer.classList.remove('open');
    drawerToggle.classList.remove('open');
    drawerToggle.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    drawerToggle.focus();
  });

  // close drawer when tapping outside (mobile friendly)
  document.addEventListener('touchstart', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (!drawer.contains(e.target) && !drawerToggle.contains(e.target)) {
      drawer.classList.remove('open');
      drawerToggle.classList.remove('open');
      drawerToggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }, { passive: true });

  // keyboard escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        drawerToggle.classList.remove('open');
        drawerToggle.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
        drawerToggle.focus();
      }
    }
  });

})();


/* FILE: js/affirmation-modal.js */
(function () {
  const modal = document.getElementById('affirmationModal');
  if (!modal) return;

  const overlay = modal.querySelector('.aff-overlay');
  const backBtn = modal.querySelector('.aff-back');
  const favBtn = modal.querySelector('.aff-fav');
  const imgEl = document.getElementById('modalImage');
  const imgLink = document.getElementById('modalImageLink');
  const titleEl = document.getElementById('affTitle');
  const subtitleEl = modal.querySelector('.aff-subtitle');
  const boxes = modal.querySelectorAll('.aff-box');
  const bullets1El = modal.querySelector('.bullets-1');
  const bullets2El = modal.querySelector('.bullets-2');

 

const banks = [
  // 0 Motivation
  [
    "One day you are literally gonna be the main character architect who built the Burj Khalifa 😎",
    "You should be proud of yourself for survived another chaotic day 👊🏻😤",
    "Half-done is still infinitely better than not started, you did what you could, and thats plenty ⛅🌟",
    "Imagine being so cracked at design that people travel across the world just to look at your buildings xD",
  ],

  // 1 Faith & Calm
  [
    "Every 'no' you got this year was just a wait, 'I have something better' from the One who loves you most",
    "I ask Allah to grant you every single wish your heart is whispering right now, Even the ones you think are too big to ask for 🤍",
    "You are deeply loved by the One who moves the clouds and the stars.",
    "Indeed, with hardship comes ease.  (Q.S. Ash-Sharh 94:5-6)"
  ],

  // 2 Self-Care
  [
    "Drink wo'ah or your brain will turn into a dry sponge 😂",
    "If you don't pick a day to rest, your body will pick it for you, and it will be inconvenient 🫩",
    "If it wont matter in 5 years, do not spend more than 5 minutes spiraling about it.",
    "A strong and amazing soul who deserves a gold star and a cozy nap 😤⭐",
    
  ]
];

const affirmationData = {
  // 0 Motivation
  "One day you are literally gonna be the main character architect who built the Burj Khalifa 😎" : {
    image: "../image/absolute-cinema-image.jpg",
    subtitle: "Big dreams start with small steps, keep building your empire 🌟",
    boxes: [
      { title: "Plan", sub: "Sketch out one idea today, just one!" },
      { title: "Action", sub: "Take a tiny step toward your creative goal." },
      { title: "Win", sub: "Even small progress is a victory yk💪" }
    ],
    bullets1: ["Dream big ✨", "Your ideas is absolute cinema!"],
    bullets2: ["Such a lovely gentleman here"]
  },

  "You should be proud of yourself for survived another chaotic day 👊🏻😤": {
    image: "../image/arabic-guy-image.jpg",
    subtitle: "Chaos survived = strength gained 💖",
    boxes: [
      { title: "Plan", sub: "Drink some wo'ah and reflect on one good thing today!" },
      { title: "Action", sub: "And hey, acknowledge your effort, even if messy." },
      { title: "Win", sub: "Give yourself a mental high-five 🙌" }
    ],
    bullets1: ["You handled it 👏"],
    bullets2: ["Pat yourself on the back 😎", "Be gentle w yourself alr? 😤😤"]
  },

  "Half-done is still infinitely better than not started, you did what you could, and thats plenty ⛅🌟": {
    image: "../image/cat-archi.jpg",
    subtitle: "Progress > perfection! Keep going 💛",
    boxes: [
      { title: "Plan", sub: "Do one thing without pressure" },
      { title: "Action", sub: "Focus on finishing, not perfecting~" },
      { title: "Win", sub: "Celebrate it with some lovely cay!" }
    ],
    bullets1: ["Progress is beautiful 🌻", "Effort counts more than perfection"],
    bullets2: ["You are enough 💯"]
  },

  "Imagine being so cracked at design that people travel across the world just to look at your buildings xD": {
    image: "../image/sketching.jpg",
    subtitle: "Visualize your future self flexing your talents 😎",
    boxes: [
      { title: "Plan", sub: "Sketch or plan a design today 💫" },
      { title: "Action", sub: "Take one creative risk 🌟" },
      { title: "Win", sub: "Admire your progress, it’s yours!" }
    ],
    bullets1: ["Others will notice YOU ARE A GENIUS 👊🏻😤"],
    bullets2: ["Dream big 🏙️", "EPICCCC results 😎"]
  },

  // 1 Faith & Calm
  "Every 'no' you got this year was just a wait, 'I have something better' from the One who loves you most": {
    image: "../image/no1.jpg",
    subtitle: "Trust the timing of your life 💛✨",
    boxes: [
      { title: "Plan", sub: "Pause and reflect on the lessons today..." },
      { title: "Action", sub: "Send a prayer or intention 🙏" },
      { title: "Win", sub: "Feel the calm of surrendering 🌿" }
    ],
    bullets1: ["Allah has your back always"],
    bullets2: ["Trust the journey 🕊️", "'No' is just a redirection"]
  },

  "I ask Allah to grant you every single wish your heart is whispering right now, Even the ones you think are too big to ask for 🤍": {
    image: "../image/no2.jpg",
    subtitle: "Speak your heart, He hears every whisper 🤍",
    boxes: [
      { title: "Plan", sub: "Take a quiet moment to rest ☕" },
      { title: "Action", sub: "Send a sincere dua 🌸" },
      { title: "Win", sub: "Feel your heart lighten 💖" }
    ],
    bullets1: [ "He listens to every heart"],
    bullets2: ["Every 'Ya Allah' you utter Is met with a 'Labbayk' 🤍"]
  },

  "You are deeply loved by the One who moves the clouds and the stars.": {
    image: "../image/no4.jpg",
    subtitle: "You are one of His masterpiece of His creation 🌌",
    boxes: [
      { title: "Plan", sub: "Take a moment to be proud of the version of you that didn't give up 😤💛" },
      { title: "Action", sub: "Reflect on one blessing today 🌿" },
      { title: "Win", sub: "Let love anchor your heart 💛" }
    ],
    bullets1: ["You are never alone, I'll always be here if you ever need me, inshallah, rest your heart ya houda 🤍",],
   
  },

  "Indeed, with hardship comes ease.  (Q.S. Ash-Sharh 94:5-6)": {
    image: "../image/no5.jpg",
    subtitle: "Every storm carries a rainbow 🌈",
    boxes: [
      { title: "Plan", sub: "Pause and acknowledge your feelings 🌙✨" },
      { title: "Action", sub: "Focus on small comforts today ☕" },
      { title: "Win", sub: "Celebrate small moments of relief 🎉" }
    ],
    bullets1: ["Hardship is temporary ⏳", "you are super strong mashallah, I'm so proud of you 💛"],
    bullets2: ["Keep moving forward, ease is coming 💪"]
  },

  // 2 Self-Care
  "Drink wo'ah or your brain will turn into a dry sponge 😂": {
    image: "../image/spongebob.jpg",
    subtitle: "Hydrate to feel alive 💧",
    boxes: [
      { title: "Plan", sub: "Pour a glass right now!" },
      { title: "Action", sub: "Take a sip, feel refreshed 😌" },
      { title: "Win", sub: "Brain happy = mood happy 🧠✨" }
    ],
    bullets1: ["Hydration = energy ⚡"],
    bullets2: ["Go grab your wo'ah, no cactus allowed!"]
  },

  "If you don't pick a day to rest, your body will pick it for you, and it will be inconvenient 🫩": {
    image: "../image/fever.jpg",
    subtitle: "No more harsh work, rest is absolute  😤",
    boxes: [
      { title: "Plan", sub: "Block a rest window today 🛌" },
      { title: "Action", sub: "Step away from stress for a moment 🌿" },
      { title: "Win", sub: "Feel your energy return ✨" }
    ],
    bullets1: ["Your body talks, soooo listennnn! 👂"],
    bullets2: ["May Allah always grant you an afiyah 💛"]
  },

  "If it wont matter in 5 years, do not spend more than 5 minutes spiraling about it.": {
    image: "../image/minion.jpg",
    subtitle: "Let it go, focus on what counts ✨",
    boxes: [
      { title: "Plan", sub: "Notice your worry, label it 🤔" },
      { title: "Action", sub: "Shift to something that grows you 🌱" },
      { title: "Win", sub: "Peace of mind gained 💖" }
    ],
    bullets1: ["Time is precious ⏳", "Focus on what matters"],
    bullets2: ["Let go gently 🕊️"]
  },

  "A strong and amazing soul who deserves a gold star and a cozy nap 😤⭐": {
    image: "../image/cozy.jpg",
    subtitle: "Even heroes need rest 🌙✨",
    boxes: [
      { title: "Plan", sub: "Set a mini self-care break today~" },
      { title: "Action", sub: "Take a cozy nap or just chillin 😌" },
      { title: "Win", sub: "Feel rejuvenated and loved 💛" }
    ],
    bullets1: [ "You deserve gentleness, always 💖"],
    bullets2: ["Recharge to shine brighter ✨😤"]
  }
};



  // OPEN MODAL FUNCTION
  function openModalFor(word) {
    const data = affirmationData[word] || {};

    titleEl.textContent = word;
    subtitleEl.textContent = data.subtitle || `Reflect on — "${word}"`;

    imgEl.src = data.image || '../image/first-image.png';
    imgEl.onerror = () => { imgEl.src = '../image/first-image.png'; };
    imgLink.href = data.image || '../image/first-image.png';

    boxes.forEach((b, i) => {
      const h = b.querySelector('.box-title');
      const s = b.querySelector('.box-sub');
      if (h) h.textContent = (data.boxes?.[i]?.title) || `Point ${i+1}`;
      if (s) s.textContent = (data.boxes?.[i]?.sub) || '';
    });

    bullets1El.innerHTML = (data.bullets1 || []).map(b => `<li>${b}</li>`).join('');
    bullets2El.innerHTML = (data.bullets2 || []).map(b => `<li>${b}</li>`).join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    backBtn.focus();
    document.body.style.overflow = 'hidden';
  }

  // CLOSE MODAL
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // EVENTS
  overlay.addEventListener('click', closeModal);
  backBtn.addEventListener('click', closeModal);

  favBtn.addEventListener('click', () => {
    const pressed = favBtn.getAttribute('aria-pressed') === 'true';
    favBtn.setAttribute('aria-pressed', String(!pressed));
    favBtn.classList.toggle('active', !pressed);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // ATTACH TO WORD LIST
  const drawerBody = document.querySelector('.drawer-body') || document;
  drawerBody.addEventListener('click', (e) => {
    const li = e.target.closest('.word-list li');
    if (!li) return;
    const text = li.textContent.trim();
    if (!text) return;

    // show existing affirmation bubble too
    if (typeof showAffirmation === 'function') {
      try { showAffirmation(text); } catch {}
    }

    openModalFor(text);
  });

  drawerBody.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const li = e.target.closest('.word-list li');
    if (!li) return;
    e.preventDefault();
    const text = li.textContent.trim();
    if (text) openModalFor(text);
  });

})();


document.addEventListener('DOMContentLoaded', () => {
  const player = document.getElementById('musicPlayer');
  const bgMusic = document.getElementById('bgMusic');
  const toggleBtn = document.getElementById('toggleMusic');
  if (!player) {
    console.warn('musicPlayer not found — check your HTML id.');
    return;
  }

  // Ensure CSS properties that help dragging on touch
  player.style.touchAction = player.style.touchAction || 'none';
  player.style.userSelect = player.style.userSelect || 'none';
  player.style.webkitUserSelect = player.style.webkitUserSelect || 'none';
  // if you used bottom:200px in CSS, JS will set top when initializing
  const savedPos = JSON.parse(localStorage.getItem('musicPlayerPos') || 'null');

  function setInitialPosition() {
    if (savedPos && typeof savedPos.x === 'number' && typeof savedPos.y === 'number') {
      player.style.left = savedPos.x + 'px';
      player.style.top  = savedPos.y + 'px';
    } else {
      const initialTop = Math.max(8, window.innerHeight - player.offsetHeight - 200);
      player.style.top = initialTop + 'px';
      player.style.left = '15px';
    }
    clampIntoView();
  }

  // playback restore (keeps your existing logic)
  const musicState = localStorage.getItem('bgMusicState');
  const musicTime = parseFloat(localStorage.getItem('bgMusicTime')) || 0;
  if (bgMusic) {
    bgMusic.currentTime = Math.min(musicTime, bgMusic.duration || Number.MAX_VALUE);
    if (musicState === 'playing') {
      bgMusic.play().catch(()=>{ /* autoplay blocked until interaction */ });
      toggleBtn.textContent = '⏸️';
      toggleBtn.setAttribute('aria-pressed', 'true');
    } else {
      toggleBtn.textContent = '🎵';
      toggleBtn.setAttribute('aria-pressed', 'false');
    }
  }

  // play/pause handler
  toggleBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().catch(()=>{});
      toggleBtn.textContent = '⏸️';
      localStorage.setItem('bgMusicState','playing');
    } else {
      bgMusic.pause();
      toggleBtn.textContent = '🎵';
      localStorage.setItem('bgMusicState','paused');
    }
  });

  // save time periodically
  setInterval(() => {
    if (bgMusic && !isNaN(bgMusic.currentTime)) localStorage.setItem('bgMusicTime', bgMusic.currentTime);
  }, 2000);

  // DRAGGING
  let isDragging = false;
  let offsetX = 0, offsetY = 0;

  function clamp(x, y) {
    const pad = 8;
    const w = player.offsetWidth, h = player.offsetHeight;
    const maxX = Math.max(pad, window.innerWidth - w - pad);
    const maxY = Math.max(pad, window.innerHeight - h - pad);
    return { x: Math.min(Math.max(x, pad), maxX), y: Math.min(Math.max(y, pad), maxY) };
  }
  function clampIntoView() {
    const rect = player.getBoundingClientRect();
    const c = clamp(rect.left, rect.top);
    player.style.left = c.x + 'px';
    player.style.top  = c.y + 'px';
  }
  function savePosition() {
    const rect = player.getBoundingClientRect();
    localStorage.setItem('musicPlayerPos', JSON.stringify({ x: Math.round(rect.left), y: Math.round(rect.top) }));
  }

  // Pointer events (preferred)
  if (window.PointerEvent) {
    player.addEventListener('pointerdown', (e) => {
      // if pointerdown is on the toggle button, don't start dragging
      if (e.button && e.button !== 0) return;
      if (toggleBtn.contains(e.target)) return;
      e.preventDefault();
      player.setPointerCapture(e.pointerId);
      const rect = player.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      isDragging = true;
      player.style.transition = 'none';
    });

    player.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const newLeft = e.clientX - offsetX;
      const newTop  = e.clientY - offsetY;
      const cl = clamp(newLeft, newTop);
      player.style.left = cl.x + 'px';
      player.style.top  = cl.y + 'px';
    });

    player.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      try { player.releasePointerCapture(e.pointerId); } catch {}
      player.style.transition = '';
      savePosition();
    });

    player.addEventListener('pointercancel', () => {
      if (!isDragging) return;
      isDragging = false;
      player.style.transition = '';
      savePosition();
    });
  } else {
    // fallback for older browsers: mouse + touch
    player.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      if (toggleBtn.contains(e.target)) return;
      e.preventDefault();
      const rect = player.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      isDragging = true;
      player.style.transition = 'none';
    });
    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const newLeft = e.clientX - offsetX;
      const newTop  = e.clientY - offsetY;
      const cl = clamp(newLeft, newTop);
      player.style.left = cl.x + 'px';
      player.style.top  = cl.y + 'px';
    });
    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      player.style.transition = '';
      savePosition();
    });

    // touch fallback
    player.addEventListener('touchstart', (e) => {
      if (toggleBtn.contains(e.target)) return;
      const t = e.touches[0];
      const rect = player.getBoundingClientRect();
      offsetX = t.clientX - rect.left;
      offsetY = t.clientY - rect.top;
      isDragging = true;
      player.style.transition = 'none';
    }, {passive:false});
    document.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const t = e.touches[0];
      const newLeft = t.clientX - offsetX;
      const newTop  = t.clientY - offsetY;
      const cl = clamp(newLeft, newTop);
      player.style.left = cl.x + 'px';
      player.style.top  = cl.y + 'px';
    }, {passive:false});
    document.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      player.style.transition = '';
      savePosition();
    });
  }

  // keep in view on resize
  window.addEventListener('resize', () => { clampIntoView(); savePosition(); });

  // init position
  setInitialPosition();
});