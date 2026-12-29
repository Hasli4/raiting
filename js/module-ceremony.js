// Visual ceremony starts after the module transition succeeds.
const startButton = document.querySelector("#startModuleCeremony");
const colors = ["#ffd66e", "#fff1b7", "#7ee0c2", "#87cfff", "#e7a5ff", "#ff947c"];
const countdownMs = 3600;
const celebrationMs = 8500;

if (startButton) {
  const dialog = document.createElement("dialog");
  dialog.className = "ceremony";
  dialog.setAttribute("aria-labelledby", "ceremonyTitle");
  dialog.innerHTML =
    '<div class="ceremony__sky" aria-hidden="true"></div>' +
    '<div class="ceremony__lights" aria-hidden="true"><i class="ceremony__beam"></i><i class="ceremony__beam"></i><i class="ceremony__beam"></i><i class="ceremony__beam"></i></div>' +
    '<div class="ceremony__rings" aria-hidden="true"></div>' +
    '<canvas class="ceremony__canvas" aria-hidden="true"></canvas>' +
    '<div class="ceremony__stage"><p class="ceremony__eyebrow">Лес открытий</p><h2 class="ceremony__title" id="ceremonyTitle"></h2><p class="ceremony__count" aria-hidden="true"></p><span class="visually-hidden" data-ceremony-announcement role="status" aria-live="polite"></span></div>' +
    '<button class="ceremony__close" type="button">Завершить показ</button>';
  document.body.append(dialog);

  const canvas = dialog.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const title = dialog.querySelector("#ceremonyTitle");
  const count = dialog.querySelector(".ceremony__count");
  const announcement = dialog.querySelector("[data-ceremony-announcement]");
  const closeButton = dialog.querySelector(".ceremony__close");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0, startTime = null, previousTime = 0, nextBurst = 0;
  let revealed = false, particles = [], width = 0, height = 0;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  function random(min, max) { return min + Math.random() * (max - min); }
  function color() { return colors[Math.floor(Math.random() * colors.length)]; }
  function burst(x, y, amount) {
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2, speed = random(75, 330), life = random(.8, 2.1);
      particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life, color: color(), size: random(2, 5), kind: "spark" });
    }
  }
  function confetti(amount, fromEdges) {
    for (let i = 0; i < amount; i++) {
      const side = Math.random() < .5, life = random(3, 6);
      particles.push({
        x: fromEdges ? (side ? 0 : width) : random(0, width),
        y: fromEdges ? height * random(.48, .85) : random(-height * .35, -8),
        vx: fromEdges ? (side ? 1 : -1) * random(100, 440) : random(-60, 60),
        vy: fromEdges ? random(-460, -200) : random(25, 100),
        life, color: color(), size: random(4, 9), rotation: random(0, 6.28), spin: random(-7, 7), kind: "paper"
      });
    }
  }
  function reveal() {
    revealed = true;
    dialog.dataset.phase = "reveal";
    title.textContent = "Новый модуль начинается!";
    announcement.textContent = title.textContent;
    count.textContent = "";
    if (!motion.matches && ctx) {
      burst(width * .22, height * .35, 95);
      burst(width * .78, height * .35, 95);
      confetti(240, true);
      confetti(140, false);
    }
  }
  function animate(now) {
    if (!dialog.open) return;
    if (startTime === null) { startTime = now; previousTime = now; }
    const elapsed = now - startTime, dt = Math.min((now - previousTime) / 1000, .04);
    previousTime = now;
    if (!revealed && elapsed >= countdownMs) reveal();
    if (!revealed) count.textContent = String(Math.max(1, 3 - Math.floor(elapsed / 1200)));
    else if (elapsed >= countdownMs + celebrationMs) { dialog.close(); return; }
    if (!motion.matches && ctx) {
      if (revealed && elapsed >= nextBurst && elapsed < countdownMs + celebrationMs - 1800) {
        burst(random(width * .1, width * .9), random(height * .12, height * .52), 65);
        confetti(35, false);
        nextBurst = elapsed + random(650, 1050);
      }
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter(function (p) {
        p.life -= dt;
        if (p.life <= 0) return false;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += (p.kind === "spark" ? 105 : 125) * dt;
        if (p.kind === "paper") { p.vx *= 1 - dt * .55; p.rotation += p.spin * dt; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life / (p.kind === "spark" ? .55 : .8));
        ctx.fillStyle = p.color;
        if (p.kind === "spark") {
          ctx.shadowColor = p.color; ctx.shadowBlur = 10;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .65);
        }
        ctx.restore();
        return true;
      });
    }
    frame = window.requestAnimationFrame(animate);
  }
  function startCeremony() {
    if (dialog.open) return;
    startTime = null; previousTime = 0; nextBurst = countdownMs + 700;
    revealed = false; particles = [];
    dialog.dataset.phase = "countdown";
    title.textContent = "Приготовьтесь"; count.textContent = "3";
    announcement.textContent = "Начинается торжественный запуск нового модуля.";
    resizeCanvas();
    dialog.showModal();
    closeButton.focus();
    frame = window.requestAnimationFrame(animate);
  }
  document.addEventListener("module-transition-started", startCeremony);
  closeButton.addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("close", function () {
    window.cancelAnimationFrame(frame); particles = [];
    if (ctx) ctx.clearRect(0, 0, width, height);
    startButton.focus();
  });
  window.addEventListener("resize", function () { if (dialog.open) resizeCanvas(); });
}
