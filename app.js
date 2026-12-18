(() => {
  const canvas = document.getElementById("demoCanvas");
  const ctx = canvas.getContext("2d");
  const hint = document.getElementById("canvasHint");
  const simCursor = document.getElementById("simCursor");
  const simLabel = document.getElementById("simLabel");
  const simDot = document.getElementById("simDot");
  const bgSelect = document.getElementById("bgSelect");
  const sizeInput = document.getElementById("brushSize");
  const undoBtn = document.getElementById("undoBtn");
  const clearBtn = document.getElementById("clearBtn");
  const simPartnerBtn = document.getElementById("simPartnerBtn");

  let activeBrush = "gouache";
  let activeColor = "#D45D53";
  let activeBg = "warm_linen";
  let drawing = false;
  let currentStroke = null;
  let strokes = [];
  let simRunning = false;

  const textures = {};
  const textureSources = {
    warm_linen: "./assets/bg-warm-linen.jpg",
    sunset_blush: "./assets/bg-sunset-blush.jpg",
    starry_dusk: "./assets/bg-starry-dusk.jpg",
  };

  Object.entries(textureSources).forEach(([key, src]) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      textures[key] = img;
      if (activeBg === key) redraw();
    };
  });

  function drawBackground() {
    const { width, height } = canvas;
    if (textures[activeBg]) {
      const img = textures[activeBg];
      const scale = Math.max(width / img.width, height / img.height);
      const sw = img.width * scale;
      const sh = img.height * scale;
      ctx.drawImage(img, (width - sw) / 2, (height - sh) / 2, sw, sh);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, width * 0.25, height);
    if (activeBg === "midnight") {
      grad.addColorStop(0, "#1A1426");
      grad.addColorStop(0.55, "#281B38");
      grad.addColorStop(1, "#14111E");
    } else if (activeBg === "sage") {
      grad.addColorStop(0, "#EEF3EC");
      grad.addColorStop(0.55, "#D9E5D8");
      grad.addColorStop(1, "#C3D5C5");
    } else {
      grad.addColorStop(0, "#FBF6EE");
      grad.addColorStop(1, "#F0E4D3");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  function drawHeartStamp(x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    const r = size * 0.9;
    ctx.shadowColor = color;
    ctx.shadowBlur = size * 0.55;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.78);
    ctx.bezierCurveTo(-r * 1.18, r * 0.12, -r * 1.05, -r * 0.85, 0, -r * 0.28);
    ctx.bezierCurveTo(r * 1.05, -r * 0.85, r * 1.18, r * 0.12, 0, r * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function buildPath(points) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x, last.y);
  }

  function drawStroke(stroke) {
    if (stroke.brush === "heart") {
      const pt = stroke.points[0];
      drawHeartStamp(pt.x, pt.y, stroke.size * 1.8, stroke.color);
      return;
    }

    if (stroke.points.length < 2) {
      const pt = stroke.points[0];
      ctx.save();
      ctx.fillStyle = stroke.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, stroke.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (stroke.brush === "gouache") {
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.size;
      buildPath(stroke.points);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.2)";
      ctx.lineWidth = stroke.size * 0.25;
      buildPath(stroke.points);
      ctx.stroke();
    } else if (stroke.brush === "glow") {
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.size * 1.2;
      ctx.shadowColor = stroke.color;
      ctx.shadowBlur = stroke.size * 1.5;
      buildPath(stroke.points);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,255,255,0.88)";
      ctx.lineWidth = Math.max(2, stroke.size * 0.34);
      buildPath(stroke.points);
      ctx.stroke();
    } else if (stroke.brush === "watercolor") {
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.size * 1.85;
      buildPath(stroke.points);
      ctx.stroke();
      ctx.globalAlpha = 0.44;
      ctx.lineWidth = stroke.size * 1.1;
      buildPath(stroke.points);
      ctx.stroke();
    } else if (stroke.brush === "chalk") {
      ctx.fillStyle = stroke.color;
      stroke.points.forEach((pt, idx) => {
        const seed = (idx * 9301 + 49297) % 233280;
        for (let k = 0; k < 6; k++) {
          const r1 = Math.sin(seed + k * 12.9898) * 43758.5453;
          const r2 = Math.sin(seed + k * 78.233) * 43758.5453;
          const ox = ((r1 - Math.floor(r1)) - 0.5) * stroke.size * 1.15;
          const oy = ((r2 - Math.floor(r2)) - 0.5) * stroke.size * 1.15;
          ctx.globalAlpha = 0.35 + ((k % 3) * 0.2);
          ctx.beginPath();
          ctx.arc(pt.x + ox, pt.y + oy, Math.max(1.2, stroke.size * 0.16), 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
    ctx.restore();
  }

  function redraw() {
    drawBackground();
    strokes.forEach(drawStroke);
    if (currentStroke) drawStroke(currentStroke);
    hint.classList.toggle("hidden", strokes.length > 0 || Boolean(currentStroke));
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function startDraw(e) {
    e.preventDefault();
    const pt = getPoint(e);
    if (activeBrush === "heart") {
      strokes.push({
        brush: "heart",
        color: activeColor,
        size: Number(sizeInput.value) * 1.35,
        points: [pt],
      });
      redraw();
      return;
    }
    drawing = true;
    currentStroke = {
      brush: activeBrush,
      color: activeColor,
      size: Number(sizeInput.value),
      points: [pt],
    };
    redraw();
  }

  function moveDraw(e) {
    if (!drawing || !currentStroke) return;
    e.preventDefault();
    currentStroke.points.push(getPoint(e));
    redraw();
  }

  function endDraw() {
    if (!drawing) return;
    drawing = false;
    if (currentStroke) {
      strokes.push(currentStroke);
      currentStroke = null;
      redraw();
    }
  }

  canvas.addEventListener("pointerdown", startDraw);
  window.addEventListener("pointermove", moveDraw);
  window.addEventListener("pointerup", endDraw);

  document.querySelectorAll("[data-brush]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-brush]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeBrush = btn.dataset.brush;
    });
  });

  document.querySelectorAll("[data-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-color]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeColor = btn.dataset.color;
    });
  });

  bgSelect.addEventListener("change", () => {
    activeBg = bgSelect.value;
    redraw();
  });

  undoBtn.addEventListener("click", () => {
    strokes.pop();
    redraw();
  });

  clearBtn.addEventListener("click", () => {
    strokes = [];
    redraw();
  });

  simPartnerBtn.addEventListener("click", () => {
    if (simRunning) return;
    simRunning = true;
    simLabel.textContent = "Partner · Painting…";
    simDot.classList.add("dot-indigo");
    simCursor.classList.add("visible");

    const isDark = activeBg === "starry_dusk" || activeBg === "midnight";
    const stroke = {
      brush: isDark ? "glow" : "gouache",
      color: isDark ? "#FF5EA8" : "#6B60B5",
      size: 16,
      points: [],
    };
    strokes.push(stroke);

    const cx = canvas.width * (0.28 + Math.random() * 0.44);
    const cy = canvas.height * (0.34 + Math.random() * 0.28);
    const scale = 68;
    const total = 44;
    let step = 0;

    function tick() {
      const t = (step / total) * Math.PI * 2;
      const x = cx + scale * (1.25 * Math.pow(Math.sin(t), 3));
      const y = cy - scale * (0.98 * Math.cos(t) - 0.35 * Math.cos(2 * t) - 0.14 * Math.cos(3 * t));
      stroke.points.push({ x, y });

      const pctX = (x / canvas.width) * 100;
      const pctY = (y / canvas.height) * 100;
      simCursor.style.left = `${pctX}%`;
      simCursor.style.top = `${pctY}%`;
      redraw();

      step += 1;
      if (step <= total) {
        setTimeout(tick, 32);
      } else {
        simCursor.classList.remove("visible");
        simDot.classList.remove("dot-indigo");
        simLabel.textContent = "Partner · Online";
        simRunning = false;
      }
    }
    tick();
  });

  redraw();
})();
