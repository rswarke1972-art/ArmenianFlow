// ===== ARMENIANFLOW CALLIGRAPHY CONTROLLER =====

let canvas, ctx;
let drawing = false;
let brushColor = "#eab308"; // Calligraphy Gold Accent

// Tracing letters definition map
const CALLIGRAPHY_DATA = {
  "Ա": {
    title: "Ա — Ayb (Letter 1)",
    sound: "Ayb",
    instructions: "1. Draw a small downward loop on the left side, curving slightly back up.<br>2. Draw a long vertical line down the right side to connect.",
    svg: `
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
        </marker>
      </defs>
      <!-- Stroke 1: Left loop -->
      <path d="M 32 40 C 15 40, 15 65, 32 65 C 45 65, 45 45, 32 45" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <!-- Stroke 2: Right stem -->
      <path d="M 60 25 L 60 70" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <text x="24" y="32" fill="#f43f5e" font-size="6" font-weight="bold">1</text>
      <text x="56" y="21" fill="#f43f5e" font-size="6" font-weight="bold">2</text>
    `
  },
  "Բ": {
    title: "Բ — Ben (Letter 2)",
    sound: "Ben",
    instructions: "1. Draw a vertical stem down the left side.<br>2. Start at the top of the stem, draw a horizontal top-bar to the right, curve down, and loop back to the bottom of the stem.",
    svg: `
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
        </marker>
      </defs>
      <!-- Stroke 1: Left vertical stem -->
      <path d="M 32 25 L 32 70" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <!-- Stroke 2: Right arch loop -->
      <path d="M 32 25 H 52 C 68 25, 68 70, 32 70" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <text x="26" y="22" fill="#f43f5e" font-size="6" font-weight="bold">1</text>
      <text x="44" y="21" fill="#f43f5e" font-size="6" font-weight="bold">2</text>
    `
  },
  "Գ": {
    title: "Գ — Gim (Letter 3)",
    sound: "Gim",
    instructions: "1. Draw a vertical line downward on the left.<br>2. Draw a horizontal line pointing to the right from the top of the vertical line.",
    svg: `
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
        </marker>
      </defs>
      <!-- Stroke 1: Vertical stem -->
      <path d="M 36 28 L 36 68" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <!-- Stroke 2: Top bar -->
      <path d="M 36 28 L 65 28" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <text x="30" y="24" fill="#f43f5e" font-size="6" font-weight="bold">1</text>
      <text x="50" y="23" fill="#f43f5e" font-size="6" font-weight="bold">2</text>
    `
  },
  "Դ": {
    title: "Դ — Da (Letter 4)",
    sound: "Da",
    instructions: "1. Draw a left vertical line downward.<br>2. Draw a horizontal top-bar to the right.<br>3. Draw a horizontal middle-bar to the right, parallel to the top-bar.",
    svg: `
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
        </marker>
      </defs>
      <!-- Stroke 1: Left vertical -->
      <path d="M 35 28 L 35 68" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <!-- Stroke 2: Top horizontal bar -->
      <path d="M 35 28 H 65" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <!-- Stroke 3: Middle horizontal bar -->
      <path d="M 35 48 H 58" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <text x="29" y="26" fill="#f43f5e" font-size="6" font-weight="bold">1</text>
      <text x="48" y="23" fill="#f43f5e" font-size="6" font-weight="bold">2</text>
      <text x="44" y="44" fill="#f43f5e" font-size="6" font-weight="bold">3</text>
    `
  },
  "Ե": {
    title: "Ե — Yech (Letter 5)",
    sound: "Yech",
    instructions: "1. Draw a curved hook starting from top, looping down to the middle.<br>2. Draw a bottom loop curving to the bottom right and flat horizontal bar.",
    svg: `
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
        </marker>
      </defs>
      <!-- Stroke 1: Top hook -->
      <path d="M 32 30 C 50 30, 50 48, 32 48" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <!-- Stroke 2: Bottom bar -->
      <path d="M 32 48 C 50 48, 50 68, 32 68 H 60" stroke="#eab308" stroke-width="3" fill="none" marker-end="url(#arrow)" />
      <text x="26" y="28" fill="#f43f5e" font-size="6" font-weight="bold">1</text>
      <text x="44" y="58" fill="#f43f5e" font-size="6" font-weight="bold">2</text>
    `
  }
};

let activeChar = "Ա";

document.addEventListener("DOMContentLoaded", () => {
  // Setup selectors
  initSelector();

  // Setup drawing board
  initCanvas();

  // Load initial letter details
  loadLetter(activeChar);

  // Hook general control events
  initControls();
});

function initSelector() {
  const btns = document.querySelectorAll(".stroke-selector-btn");
  btns.forEach(btn => {
    btn.onclick = () => {
      // Remove active states
      btns.forEach(b => b.classList.remove("active"));
      // Add active state to selection
      btn.classList.add("active");

      activeChar = btn.getAttribute("data-char");
      loadLetter(activeChar);
    };
  });
}

function loadLetter(char) {
  const item = CALLIGRAPHY_DATA[char];
  if (!item) return;

  // Update Text descriptions
  document.getElementById("strokeTitle").innerText = item.title;
  document.getElementById("strokeInstructions").innerHTML = item.instructions;
  document.getElementById("calGuidance").innerText = char;
  
  // Render guides overlay
  document.getElementById("guidelineArrows").innerHTML = item.svg;

  // Speak sound
  speakArmenian(char.toLowerCase(), item.sound);

  // Reset drawing panel
  clearCanvas();
}

function initControls() {
  document.getElementById("btnClearCal").onclick = () => clearCanvas();

  document.getElementById("btnPlaySoundCal").onclick = () => {
    const item = CALLIGRAPHY_DATA[activeChar];
    if (item) {
      speakArmenian(activeChar.toLowerCase(), item.sound);
    }
  };

  // Toggle Guides visibility handler
  const chk = document.getElementById("chkToggleGuides");
  chk.onchange = (e) => {
    const overlay = document.getElementById("guidelineArrows");
    const guide = document.getElementById("calGuidance");
    
    if (e.target.checked) {
      overlay.style.opacity = "1";
      guide.style.opacity = "0.15";
    } else {
      overlay.style.opacity = "0";
      guide.style.opacity = "0";
    }
  };
}

// Canvas interactions implementation
function initCanvas() {
  canvas = document.getElementById("calligraphyCanvas");
  if (!canvas) return;
  ctx = canvas.getContext("2d");

  // Calibrate coordinate spacing
  adjustCanvasResolution();
  window.addEventListener("resize", adjustCanvasResolution);

  // Bind mouse coordinates
  canvas.addEventListener("mousedown", startDrawing);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", stopDrawing);
  canvas.addEventListener("mouseleave", stopDrawing);

  // Touch listener mapping for responsive screens
  canvas.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      const mouseEvent = new MouseEvent("mousedown", {
        clientX: touch.clientX,
        clientY: touch.clientY
      });
      canvas.dispatchEvent(mouseEvent);
    }
  }, { passive: false });

  canvas.addEventListener("touchmove", (e) => {
    e.preventDefault(); // Lock scroll while drawing
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      const mouseEvent = new MouseEvent("mousemove", {
        clientX: touch.clientX,
        clientY: touch.clientY
      });
      canvas.dispatchEvent(mouseEvent);
    }
  }, { passive: false });

  canvas.addEventListener("touchend", () => {
    const mouseEvent = new MouseEvent("mouseup", {});
    canvas.dispatchEvent(mouseEvent);
  }, { passive: false });
}

function adjustCanvasResolution() {
  if (!canvas) return;
  const frame = document.getElementById("calCanvasFrame");
  if (!frame) return;

  const rect = frame.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;

  applyBrushStyles();
}

function applyBrushStyles() {
  if (!ctx) return;
  ctx.strokeStyle = brushColor;
  ctx.lineWidth = 14; // Thicker calligraphic nib brush
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.clientX || (e.touches && e.touches[0].clientX);
  const clientY = e.clientY || (e.touches && e.touches[0].clientY);
  return {
    x: (clientX - rect.left) * (canvas.width / rect.width),
    y: (clientY - rect.top) * (canvas.height / rect.height)
  };
}

function startDrawing(e) {
  drawing = true;
  const pos = getMousePos(e);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
  document.getElementById("calCanvasFrame").classList.add("active-drawing");
}

function draw(e) {
  if (!drawing) return;
  const pos = getMousePos(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}

function stopDrawing() {
  if (drawing) {
    drawing = false;
    ctx.closePath();
    document.getElementById("calCanvasFrame").classList.remove("active-drawing");
  }
}

function clearCanvas() {
  if (ctx && canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
