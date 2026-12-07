// The app's menu-screen night sky (NightSkyLayer, .menu arrangement):
// the home painting's 34 stars, mirrored and spread down the screen,
// each breathing on its own slow cycle. Painting pixels, 1672 x 941.
// Stars never sit behind text: anything marked .clear-of-stars hides
// the stars under it.
(function () {
  const PAINTING = { w: 1672, h: 941 };
  const STARS = [ // [x, y, size, sparkle]
  [967.0, 53.9, 5, false],
  [1620.0, 68.4, 5, false],
  [1261.1, 73.4, 5, false],
  [116.1, 103.7, 22, true],
  [479.8, 117.0, 5, false],
  [1331.1, 119.4, 5, false],
  [1156.4, 125.2, 16, true],
  [1547.6, 150.8, 5, false],
  [776.1, 159.7, 5, false],
  [590.1, 187.3, 22, true],
  [36.1, 188.8, 5, false],
  [1605.5, 208.2, 6, false],
  [249.5, 220.4, 4, false],
  [1096.0, 224.5, 5, false],
  [1441.1, 229.4, 5, false],
  [911.8, 244.7, 24, true],
  [680.2, 282.6, 5, false],
  [1214.0, 296.1, 5, false],
  [1386.1, 299.4, 5, false],
  [428.4, 316.7, 15, true],
  [993.9, 365.8, 4, false],
  [751.4, 372.8, 4, false],
  [1409.4, 384.4, 4, false],
  [504.0, 398.0, 5, false],
  [1617.8, 413.9, 4, false],
  [53.7, 428.2, 4, false],
  [1203.0, 437.1, 19, true],
  [866.4, 446.7, 4, false],
  [1507.3, 466.3, 4, false],
  [265.6, 467.1, 5, false],
  [627.7, 471.8, 16, true],
  [1043.9, 491.2, 5, false],
  [941.4, 589.6, 4, false],
  [586.8, 656.3, 2, false],
  ];
  const SKY = [ // [painting row, r, g, b]
    [0, 0.016, 0.125, 0.282], [100, 0.016, 0.125, 0.294], [200, 0.020, 0.133, 0.310],
    [300, 0.024, 0.145, 0.325], [400, 0.031, 0.157, 0.353], [500, 0.043, 0.173, 0.384],
    [600, 0.055, 0.196, 0.424], [720, 0.067, 0.227, 0.486], [941, 0.071, 0.239, 0.510],
  ];
  const STAR = "245,227,173"; // 0.96, 0.89, 0.68

  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let w = 0, h = 0, scale = 1, ox = 0, oy = 0, gradient = null;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.max(w / PAINTING.w, h / PAINTING.h);
    ox = (w - PAINTING.w * scale) / 2;
    oy = (h - PAINTING.h * scale) / 2;
    gradient = ctx.createLinearGradient(0, oy, 0, oy + PAINTING.h * scale);
    for (const [y, r, g, b] of SKY) {
      gradient.addColorStop(y / PAINTING.h, `rgb(${r * 255},${g * 255},${b * 255})`);
    }
  }

  function keepOut() {
    const rects = [];
    for (const el of document.querySelectorAll(".clear-of-stars")) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > h) continue;
      rects.push({ l: r.left - 2, t: r.top - 2, r: r.right + 2, b: r.bottom + 2 });
    }
    return rects;
  }

  function sparkle(x, y, reach, waist) {
    ctx.beginPath();
    ctx.moveTo(x, y - reach);
    ctx.quadraticCurveTo(x + waist, y - waist, x + reach, y);
    ctx.quadraticCurveTo(x + waist, y + waist, x, y + reach);
    ctx.quadraticCurveTo(x - waist, y + waist, x - reach, y);
    ctx.quadraticCurveTo(x - waist, y - waist, x, y - reach);
    ctx.closePath();
  }

  function glow(x, y, radius, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, `rgba(${STAR},${alpha})`);
    g.addColorStop(1, `rgba(${STAR},0)`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  }

  function draw(time) {
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    const avoid = keepOut();
    STARS.forEach(([sx, sy, size, isSparkle], i) => {
      const phase = i * 2.399;
      const period = 2.6 + ((i * 37) % 17) / 17 * 2.4;
      const breath = still.matches ? 0.75 : 0.5 + 0.5 * Math.sin(time * 2 * Math.PI / period + phase);
      const x = ox + (PAINTING.w - sx) * scale;
      const y = oy + (sy * 1.3 + 40) * scale;
      const s = size * scale;
      const core = isSparkle ? s / 2 * 1.05 : Math.max(s * 0.32, 0.8) * 1.6;
      if (avoid.some(r => x + core > r.l && x - core < r.r && y + core > r.t && y - core < r.b)) return;
      if (isSparkle) {
        const reach = s / 2 * (0.9 + 0.15 * breath);
        glow(x, y, reach * 1.6, 0.35 * breath + 0.1);
        sparkle(x, y, reach, reach * 0.22);
        ctx.fillStyle = `rgba(${STAR},${0.75 + 0.25 * breath})`;
        ctx.fill();
      } else {
        const r = Math.max(s * 0.32, 0.8);
        glow(x, y, r * 2.4, 0.3 * breath + 0.05);
        ctx.fillStyle = `rgba(${STAR},${0.55 + 0.45 * breath})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  let last = 0;
  function frame(now) {
    if (now - last >= 50) { last = now; draw(now / 1000); } // 20 fps, as in the app
    requestAnimationFrame(frame);
  }
  window.addEventListener("resize", () => { resize(); draw(last / 1000); });
  resize();
  requestAnimationFrame(frame);
})();
