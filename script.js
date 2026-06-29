/* ============================================================
   ROMANTIC DATE INVITE — Shared JavaScript
   Floating hearts, sparkles, music toggle, confetti, transitions
   ============================================================ */

/* ---------- Floating hearts + sparkles background ---------- */
function initBackgroundFX() {
  const layer = document.querySelector('.bg-layer');
  if (!layer) return;

  const heartEmojis = ['💗', '💕', '💖', '💓', '❤️'];
  const HEART_COUNT = window.innerWidth < 600 ? 10 : 18;
  const SPARKLE_COUNT = window.innerWidth < 600 ? 8 : 14;

  for (let i = 0; i < HEART_COUNT; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (1 + Math.random() * 1.4) + 'rem';
    heart.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
    heart.style.animationDuration = (9 + Math.random() * 10) + 's';
    heart.style.animationDelay = (Math.random() * 12) + 's';
    layer.appendChild(heart);
  }

  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animationDuration = (1.8 + Math.random() * 2.4) + 's';
    sparkle.style.animationDelay = (Math.random() * 4) + 's';
    layer.appendChild(sparkle);
  }
}

/* ---------- Background music toggle ---------- */
function initMusicToggle() {
  const btn = document.querySelector('.music-toggle');
  if (!btn) return;

  // Ambient romantic tone generated via Web Audio API (no external file needed).
  let audioCtx = null;
  let oscillators = [];
  let isPlaying = false;

  function startAmbientMusic() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const notes = [261.63, 329.63, 392.00]; // soft C major triad, gentle pad
  ...
}

function stopAmbientMusic() {
  ...
}
});// soft C major triad, gentle pad
    oscillators = notes.map((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      // gentle fade in
      gain.gain.linearRampToValueAtTime(0.025 - i * 0.005, audioCtx.currentTime + 1.2);
      return { osc, gain };
    });
  }

  function stopAmbientMusic() {
    if (!audioCtx) return;
    oscillators.forEach(({ osc, gain }) => {
      gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.6);
    });
    setTimeout(() => {
      oscillators.forEach(({ osc }) => osc.stop());
      audioCtx.close();
      audioCtx = null;
    }, 700);
  }

  btn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    btn.classList.toggle('playing', isPlaying);
    btn.textContent = isPlaying ? '🔊' : '🎵';
    if (isPlaying) {
      startAmbientMusic();
    } else {
      stopAmbientMusic();
    }
  });
}

/* ---------- Typing effect for headings ---------- */
function typeText(el, text, speed = 55, onDone) {
  el.textContent = '';
  el.classList.remove('done');
  let i = 0;
  function step() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(step, speed);
    } else {
      el.classList.add('done');
      if (onDone) onDone();
    }
  }
  step();
}

/* ---------- Page transition (fade overlay before navigating) ---------- */
function navigateWithTransition(url, emoji = '💖') {
  const overlay = document.querySelector('.page-transition');
  if (!overlay) {
    window.location.href = url;
    return;
  }
  overlay.textContent = emoji;
  overlay.classList.add('active');
  setTimeout(() => {
    window.location.href = url;
  }, 480);
}

/* ---------- Confetti (canvas-based, no library) ---------- */
function launchConfetti(durationMs = 3200) {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#D4477A', '#FFC1DD', '#E4D2FF', '#FFD9E8', '#8B6F9E', '#ffffff'];
  const pieces = [];
  const COUNT = window.innerWidth < 600 ? 90 : 160;

  for (let i = 0; i < COUNT; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 3,
      speedX: Math.random() * 2 - 1,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 8 - 4,
      shape: Math.random() > 0.5 ? 'rect' : 'heart'
    });
  }

  const startTime = performance.now();

  function drawHeart(c, x, y, size) {
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
    c.bezierCurveTo(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
    c.fill();
  }

  function frame(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      if (p.y > canvas.height + 30) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        drawHeart(ctx, 0, 0, p.size / 2);
      }
      ctx.restore();
    });

    if (now - startTime < durationMs) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      window.removeEventListener('resize', resize);
    }
  }
  requestAnimationFrame(frame);
}

/* ---------- Playful "dodge" effect for NO button (optional fun touch) ---------- */
function initDodgingNoButton() {
  const noBtn = document.querySelector('.btn-no[data-dodge]');
  if (!noBtn) return;
  let dodgeCount = 0;
  const maxDodges = 4;

  noBtn.addEventListener('mouseenter', () => {
    if (dodgeCount >= maxDodges) return;
    dodgeCount++;
    const x = (Math.random() - 0.5) * 140;
    const y = (Math.random() - 0.5) * 60;
    noBtn.classList.add('dodging');
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  });
}

/* ---------- Init on load ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initBackgroundFX();
  initMusicToggle();
  initDodgingNoButton();
});
