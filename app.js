(() => {
  // --- Theme toggle (Dark / Light mode) ---
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("duet_site_theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("duet_site_theme", next);
    });
  }

  // --- Interactive v2 Canvas Demo ---
  const canvas = document.getElementById("demoCanvas");
  const ctx = canvas.getContext("2d");
  const hint = document.getElementById("canvasHint");
  const simCursor = document.getElementById("simCursor");
  const simLabel = document.getElementById("simLabel");
  const simDot = document.getElementById("simDot");
  const bgSelect = document.getElementById("bgSelect");
  const solidPicker = document.getElementById("solidColorPicker");
  const bgPhotoInput = document.getElementById("bgPhotoInput");
  const layerPhotoInput = document.getElementById("layerPhotoInput");
  const addTextBtn = document.getElementById("addTextBtn");
  const sizeInput = document.getElementById("brushSize");
  const undoBtn = document.getElementById("undoBtn");
  const clearBtn = document.getElementById("clearBtn");
  const simPartnerBtn = document.getElementById("simPartnerBtn");

  const layerBar = document.getElementById("layerBar");
  const layerScaleDown = document.getElementById("layerScaleDown");
  const layerScaleUp = document.getElementById("layerScaleUp");
  const layerRotate = document.getElementById("layerRotate");
  const layerDelete = document.getElementById("layerDelete");
  const layerDone = document.getElementById("layerDone");

  let activeBrush = "gouache";
  let activeColor = "#D45D53";
  let activeBg = "warm_linen";
  let solidColor = solidPicker.value || "#FCE4DF";
  let customBgImage = null;

  let drawing = false;
  let draggingLayer = null;
  let dragOffset = { x: 0, y: 0 };
  let currentStroke = null;
  let strokes = [];
  let layers = []; // { id, type: 'text'|'image', x, y, scale, rotation, text, color, img }
  let selectedLayerId = null;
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

  function drawCover(img) {
    const { width, height } = canvas;
    const scale = Math.max(width / img.width, height / img.height);
    const sw = img.width * scale;
    const sh = img.height * scale;
    ctx.drawImage(img, (width - sw) / 2, (height - sh) / 2, sw, sh);
  }

  function drawBackground() {
    const { width, height } = canvas;
    if (activeBg === "image" && customBgImage) {
      drawCover(customBgImage);
      return;
    }
    if (activeBg === "solid") {
      ctx.fillStyle = solidColor;
      ctx.fillRect(0, 0, width, height);
      return;
    }
    if (textures[activeBg]) {
      drawCover(textures[activeBg]);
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

  function getLayerBounds(layer) {
    if (layer.type === "image" && layer.img) {
      const base = 190 * layer.scale;
      const ratio = layer.img.width / Math.max(1, layer.img.height);
      const w = ratio >= 1 ? base : base * ratio;
      const h = ratio >= 1 ? base / ratio : base;
      return { w, h };
    }
    ctx.save();
    ctx.font = `600 ${Math.round(34 * layer.scale)}px "Playfair Display", Georgia, serif`;
    const m = ctx.measureText(layer.text);
    ctx.restore();
    return { w: Math.max(80, m.width + 38 * layer.scale), h: 58 * layer.scale };
  }

  function drawLayer(layer) {
    const { w, h } = getLayerBounds(layer);
    const isSelected = layer.id === selectedLayerId;

    ctx.save();
    ctx.translate(layer.x, layer.y);
    ctx.rotate((layer.rotation * Math.PI) / 180);

    if (layer.type === "image" && layer.img) {
      ctx.shadowColor = "rgba(0,0,0,0.28)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      const r = 16;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, r);
      ctx.save();
      ctx.clip();
      ctx.drawImage(layer.img, -w / 2, -h / 2, w, h);
      ctx.restore();
    } else {
      ctx.fillStyle = "rgba(255, 252, 248, 0.92)";
      ctx.shadowColor = "rgba(0,0,0,0.16)";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 18 * layer.scale);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.font = `600 ${Math.round(34 * layer.scale)}px "Playfair Display", Georgia, serif`;
      ctx.fillStyle = layer.color;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(layer.text, 0, 2);
    }

    if (isSelected) {
      ctx.strokeStyle = "#D45D53";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 18);
      ctx.stroke();
      const corners = [
        [-w / 2 - 6, -h / 2 - 6],
        [w / 2 + 6, -h / 2 - 6],
        [-w / 2 - 6, h / 2 + 6],
        [w / 2 + 6, h / 2 + 6],
      ];
      corners.forEach(([cx, cy]) => {
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }
    ctx.restore();
  }

  function updateLayerBar() {
    layerBar.hidden = !selectedLayerId;
  }

  function redraw() {
    drawBackground();
    strokes.forEach(drawStroke);
    if (currentStroke) drawStroke(currentStroke);
    layers.forEach(drawLayer);
    hint.classList.toggle("hidden", strokes.length > 0 || layers.length > 0 || Boolean(currentStroke));
    updateLayerBar();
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

  function hitTestLayer(pt) {
    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = layers[i];
      const { w, h } = getLayerBounds(layer);
      const dx = pt.x - layer.x;
      const dy = pt.y - layer.y;
      const rad = Math.hypot(w, h) * 0.45;
      if (Math.hypot(dx, dy) <= rad) return layer;
    }
    return null;
  }

  function startDraw(e) {
    e.preventDefault();
    const pt = getPoint(e);
    const hit = hitTestLayer(pt);
    if (hit) {
      selectedLayerId = hit.id;
      draggingLayer = hit;
      dragOffset = { x: pt.x - hit.x, y: pt.y - hit.y };
      redraw();
      return;
    }

    if (selectedLayerId) {
      selectedLayerId = null;
      redraw();
      return;
    }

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
    if (draggingLayer) {
      e.preventDefault();
      const pt = getPoint(e);
      draggingLayer.x = pt.x - dragOffset.x;
      draggingLayer.y = pt.y - dragOffset.y;
      redraw();
      return;
    }
    if (!drawing || !currentStroke) return;
    e.preventDefault();
    currentStroke.points.push(getPoint(e));
    redraw();
  }

  function endDraw() {
    draggingLayer = null;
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

  canvas.addEventListener("wheel", (e) => {
    if (!selectedLayerId) return;
    const layer = layers.find((l) => l.id === selectedLayerId);
    if (!layer) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.08 : 0.92;
    layer.scale = Math.min(2.8, Math.max(0.4, layer.scale * factor));
    redraw();
  }, { passive: false });

  document.querySelectorAll("[data-brush]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-brush]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeBrush = btn.dataset.brush;
      selectedLayerId = null;
      redraw();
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

  solidPicker.addEventListener("input", () => {
    solidColor = solidPicker.value;
    activeBg = "solid";
    bgSelect.value = "solid";
    redraw();
  });

  bgPhotoInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        customBgImage = img;
        activeBg = "image";
        redraw();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  addTextBtn.addEventListener("click", () => {
    const note = window.prompt("Type text to place on the canvas:", "Good morning ♥");
    if (!note || !note.trim()) return;
    const id = `t_${Date.now()}`;
    layers.push({
      id,
      type: "text",
      text: note.trim().slice(0, 60),
      color: activeColor,
      x: canvas.width * 0.5,
      y: canvas.height * 0.45,
      scale: 1,
      rotation: -2,
    });
    selectedLayerId = id;
    redraw();
  });

  layerPhotoInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const id = `i_${Date.now()}`;
        layers.push({
          id,
          type: "image",
          img,
          x: canvas.width * 0.5,
          y: canvas.height * 0.5,
          scale: 1,
          rotation: 0,
        });
        selectedLayerId = id;
        redraw();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  layerScaleDown.addEventListener("click", () => {
    const l = layers.find((x) => x.id === selectedLayerId);
    if (l) { l.scale = Math.max(0.4, l.scale * 0.85); redraw(); }
  });
  layerScaleUp.addEventListener("click", () => {
    const l = layers.find((x) => x.id === selectedLayerId);
    if (l) { l.scale = Math.min(2.8, l.scale * 1.18); redraw(); }
  });
  layerRotate.addEventListener("click", () => {
    const l = layers.find((x) => x.id === selectedLayerId);
    if (l) { l.rotation += 15; redraw(); }
  });
  layerDelete.addEventListener("click", () => {
    layers = layers.filter((x) => x.id !== selectedLayerId);
    selectedLayerId = null;
    redraw();
  });
  layerDone.addEventListener("click", () => {
    selectedLayerId = null;
    redraw();
  });

  undoBtn.addEventListener("click", () => {
    if (strokes.length > 0) strokes.pop();
    else if (layers.length > 0) {
      const removed = layers.pop();
      if (removed.id === selectedLayerId) selectedLayerId = null;
    }
    redraw();
  });

  clearBtn.addEventListener("click", () => {
    strokes = [];
    layers = [];
    selectedLayerId = null;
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

      simCursor.style.left = `${(x / canvas.width) * 100}%`;
      simCursor.style.top = `${(y / canvas.height) * 100}%`;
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
