/**
 * 2D-canvas painters for the live screens on the 3D models.
 * Each painter is pure drawing code: (ctx, width, height, timeSeconds) → void.
 * They are rendered into CanvasTextures and mapped onto the "Screen_*" meshes.
 */

export type Painter = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

const FONT = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

const INDIGO = "#6366f1";
const SKY = "#38bdf8";
const EMERALD = "#34d399";

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function gradient(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, a = INDIGO, b = SKY) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  return g;
}

/* ───────────────────────── Phone: banking-style app ───────────────────────── */

export const paintPhone: Painter = (ctx, w, h, t) => {
  const R = 58; // matches the physical corner radius of the display
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  rr(ctx, 0, 0, w, h, R);
  ctx.clip();

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#0f1020");
  bg.addColorStop(1, "#0a0b14");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Status bar
  ctx.fillStyle = "#e5e7eb";
  ctx.font = `600 26px ${FONT}`;
  ctx.fillText("9:41", 48, 62);
  ctx.fillRect(w - 110, 44, 46, 20);
  ctx.fillStyle = EMERALD;
  ctx.fillRect(w - 108, 46, 34, 16);

  // Header
  ctx.fillStyle = "#9ca3af";
  ctx.font = `500 26px ${FONT}`;
  ctx.fillText("Good morning,", 44, 150);
  ctx.fillStyle = "#fff";
  ctx.font = `700 40px ${FONT}`;
  ctx.fillText("Vanhong 👋", 44, 196);

  // Balance card
  const cy = 236;
  rr(ctx, 36, cy, w - 72, 220, 34);
  ctx.fillStyle = gradient(ctx, 36, cy, w - 36, cy + 220);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.font = `500 24px ${FONT}`;
  ctx.fillText("Total balance", 70, cy + 56);
  ctx.fillStyle = "#fff";
  ctx.font = `800 58px ${FONT}`;
  const balance = 12480 + Math.round(Math.sin(t * 0.6) * 35);
  ctx.fillText(`$${balance.toLocaleString("en-US")}.40`, 70, cy + 124);
  ctx.font = `600 24px ${FONT}`;
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillText("▲ 4.2% this week", 70, cy + 176);

  // Chart
  const gy = 500;
  ctx.fillStyle = "#fff";
  ctx.font = `700 30px ${FONT}`;
  ctx.fillText("Spending", 44, gy);
  const cx0 = 44, cw = w - 88, ch = 170, cTop = gy + 30;
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(cx0, cTop + (ch / 3) * i);
    ctx.lineTo(cx0 + cw, cTop + (ch / 3) * i);
    ctx.stroke();
  }
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const x = cx0 + (cw / 60) * i;
    const y = cTop + ch * 0.55 - Math.sin(i * 0.22 + t * 1.4) * 40 - Math.sin(i * 0.07 + t * 0.5) * 30;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineWidth = 6;
  ctx.strokeStyle = gradient(ctx, cx0, 0, cx0 + cw, 0, SKY, INDIGO);
  ctx.stroke();

  // Transactions
  const items = [
    ["☕", "Coffee Commerce", "-$4.50"],
    ["🛒", "Groceries", "-$32.10"],
    ["💼", "Salary", "+$2,400"],
    ["📱", "Mobile top-up", "-$5.00"],
  ];
  items.forEach(([icon, label, amount], i) => {
    const y = 760 + i * 92;
    rr(ctx, 36, y, w - 72, 76, 22);
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fill();
    ctx.font = `34px ${FONT}`;
    ctx.fillText(icon, 56, y + 50);
    ctx.fillStyle = "#e5e7eb";
    ctx.font = `600 26px ${FONT}`;
    ctx.fillText(label, 112, y + 47);
    ctx.fillStyle = amount.startsWith("+") ? EMERALD : "#cbd5e1";
    ctx.textAlign = "right";
    ctx.fillText(amount, w - 60, y + 47);
    ctx.textAlign = "left";
  });

  // Tab bar
  rr(ctx, 60, h - 120, w - 120, 78, 39);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fill();
  [0, 1, 2, 3].forEach((i) => {
    const x = 60 + ((w - 120) / 4) * (i + 0.5);
    ctx.beginPath();
    ctx.arc(x, h - 81, i === 0 ? 14 : 10, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? INDIGO : "rgba(255,255,255,0.35)";
    ctx.fill();
  });

  // Notification sliding in every few seconds
  const cycle = t % 7;
  const show = cycle > 1.2 && cycle < 4.6;
  const p = show ? Math.min(1, (cycle - 1.2) / 0.4) : Math.max(0, 1 - (cycle - 4.6) / 0.4);
  if (p > 0) {
    const ny = -110 + p * 196;
    rr(ctx, 30, ny, w - 60, 100, 28);
    ctx.fillStyle = "rgba(30,32,48,0.96)";
    ctx.fill();
    rr(ctx, 50, ny + 22, 56, 56, 16);
    ctx.fillStyle = gradient(ctx, 50, ny, 106, ny + 56);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = `700 24px ${FONT}`;
    ctx.fillText("Payment received", 124, ny + 44);
    ctx.fillStyle = "#9ca3af";
    ctx.font = `500 22px ${FONT}`;
    ctx.fillText("+$240.00 from Smart Certificate", 124, ny + 76);
  }

  // Dynamic island
  rr(ctx, w / 2 - 62, 26, 124, 38, 19);
  ctx.fillStyle = "#000";
  ctx.fill();
  ctx.restore();
};

/* ───────────────────────── Monitor: website ───────────────────────── */

export const paintWebsite: Painter = (ctx, w, h, t) => {
  ctx.fillStyle = "#0b0c12";
  ctx.fillRect(0, 0, w, h);

  // Browser chrome
  ctx.fillStyle = "#16171f";
  ctx.fillRect(0, 0, w, 54);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(28 + i * 26, 27, 8, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  rr(ctx, 120, 13, w - 240, 28, 14);
  ctx.fillStyle = "#0b0c12";
  ctx.fill();
  ctx.fillStyle = "#9ca3af";
  ctx.font = `16px ${MONO}`;
  ctx.fillText("🔒 vanhong.dev", 140, 32);

  // Scrolling page content
  const scroll = (Math.sin(t * 0.35) * 0.5 + 0.5) * 260;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 54, w, h - 54);
  ctx.clip();
  ctx.translate(0, 54 - scroll);

  // Nav
  ctx.fillStyle = "#fff";
  ctx.font = `700 22px ${FONT}`;
  ctx.fillText("<Vanhong />", 60, 52);
  ctx.fillStyle = "#9ca3af";
  ctx.font = `500 17px ${FONT}`;
  ["Work", "Stack", "About", "Contact"].forEach((s, i) => ctx.fillText(s, w - 470 + i * 100, 52));

  // Hero
  const glow = ctx.createRadialGradient(w * 0.75, 200, 20, w * 0.75, 200, 360);
  glow.addColorStop(0, "rgba(99,102,241,0.45)");
  glow.addColorStop(1, "rgba(99,102,241,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 80, w, 420);
  ctx.fillStyle = "#fff";
  ctx.font = `800 68px ${FONT}`;
  ctx.fillText("Build fast.", 60, 190);
  ctx.fillStyle = gradient(ctx, 60, 0, 520, 0);
  ctx.fillText("Ship faster.", 60, 268);
  ctx.fillStyle = "#9ca3af";
  ctx.font = `400 22px ${FONT}`;
  ctx.fillText("Next.js · Spring Boot · PostgreSQL · AWS", 60, 318);
  rr(ctx, 60, 350, 190, 54, 27);
  ctx.fillStyle = INDIGO;
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = `600 19px ${FONT}`;
  ctx.fillText("View projects →", 86, 384);
  rr(ctx, 266, 350, 150, 54, 27);
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#e5e7eb";
  ctx.fillText("GitHub", 308, 384);

  // Floating hero card
  const fy = 140 + Math.sin(t * 1.2) * 10;
  rr(ctx, w - 470, fy, 380, 250, 22);
  ctx.fillStyle = "#151622";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const bh = 40 + ((Math.sin(t * 2 + i) + 1) / 2) * 120;
    rr(ctx, w - 440 + i * 58, fy + 220 - bh, 36, bh, 8);
    ctx.fillStyle = gradient(ctx, 0, fy + 220 - bh, 0, fy + 220, SKY, INDIGO);
    ctx.fill();
  }

  // Feature cards
  const cards = ["⚡ Performance", "🔐 Security", "📱 Responsive"];
  cards.forEach((c, i) => {
    const x = 60 + i * ((w - 120) / 3);
    const cw = (w - 120) / 3 - 24;
    rr(ctx, x, 470, cw, 180, 20);
    ctx.fillStyle = "#13141d";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = `700 24px ${FONT}`;
    ctx.fillText(c, x + 26, 526);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    [0, 1, 2].forEach((l) => {
      rr(ctx, x + 26, 556 + l * 26, cw - 60 - l * 40, 12, 6);
      ctx.fill();
    });
  });
  ctx.restore();

  // Cursor gliding between targets
  const cxp = w * 0.2 + (Math.sin(t * 0.8) * 0.5 + 0.5) * w * 0.5;
  const cyp = h * 0.45 + Math.cos(t * 0.6) * h * 0.18;
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.moveTo(cxp, cyp);
  ctx.lineTo(cxp + 22, cyp + 18);
  ctx.lineTo(cxp + 10, cyp + 20);
  ctx.lineTo(cxp + 4, cyp + 32);
  ctx.closePath();
  ctx.fill();
};

/* ───────────────────────── Security screens ───────────────────────── */

const TERMINAL_LINES: [string, string][] = [
  ["$", "nmap -sV -T4 10.10.10.5   # authorised lab target"],
  ["", "Starting Nmap 7.95 ( https://nmap.org )"],
  ["+", "22/tcp   open  ssh      OpenSSH 8.9p1"],
  ["+", "80/tcp   open  http     nginx 1.24.0"],
  ["+", "443/tcp  open  https    nginx 1.24.0"],
  ["$", "nuclei -u https://lab.local -severity medium,high"],
  ["!", "[medium] missing-security-headers  /"],
  ["!", "[high]   outdated-tls-version     :443"],
  ["$", "wazuh-logtest --tail auth.log"],
  ["+", "rule 5710: sshd brute force blocked (fail2ban)"],
  ["$", "./report --out findings.pdf"],
  ["✓", "2 findings · remediation plan generated"],
];

export const paintTerminal: Painter = (ctx, w, h, t) => {
  ctx.fillStyle = "#07080c";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#11131a";
  ctx.fillRect(0, 0, w, 40);
  ctx.fillStyle = "#9ca3af";
  ctx.font = `15px ${MONO}`;
  ctx.fillText("vanhong@kali: ~/lab", 20, 26);

  const visible = Math.floor((t * 1.6) % (TERMINAL_LINES.length + 4));
  ctx.font = `19px ${MONO}`;
  TERMINAL_LINES.slice(0, Math.min(visible, TERMINAL_LINES.length)).forEach(([p, line], i) => {
    const y = 78 + i * 38;
    const color = p === "$" ? "#e5e7eb" : p === "!" ? "#fbbf24" : p === "✓" ? EMERALD : p === "+" ? SKY : "#6b7280";
    ctx.fillStyle = p === "$" ? INDIGO : color;
    ctx.fillText(p === "$" ? "❯" : p ? `[${p}]` : "", 20, y);
    ctx.fillStyle = color;
    ctx.fillText(line, p === "$" ? 46 : 64, y);
  });
  if (Math.floor(t * 2) % 2 === 0) {
    const y = 78 + Math.min(visible, TERMINAL_LINES.length) * 38;
    ctx.fillStyle = INDIGO;
    ctx.fillRect(20, y - 18, 11, 22);
  }
};

const CODE: [string, string][][] = [
  [["kw", "def "], ["fn", "scan_headers"], ["pn", "(url: "], ["ty", "str"], ["pn", ") -> "], ["ty", "dict"], ["pn", ":"]],
  [["cm", '    """Report missing security headers."""']],
  [["pn", "    resp = "], ["fn", "requests.get"], ["pn", "(url, timeout="], ["nu", "5"], ["pn", ")"]],
  [["pn", "    required = ["], ["st", '"CSP"'], ["pn", ", "], ["st", '"HSTS"'], ["pn", ", "], ["st", '"X-Frame"'], ["pn", "]"]],
  [["kw", "    return "], ["pn", "{h: h "], ["kw", "in "], ["pn", "resp.headers "], ["kw", "for "], ["pn", "h "], ["kw", "in "], ["pn", "required}"]],
  [],
  [["kw", "@app.get"], ["pn", "("], ["st", '"/api/health"'], ["pn", ")"]],
  [["kw", "def "], ["fn", "health"], ["pn", "():"]],
  [["kw", "    return "], ["pn", "{"], ["st", '"status"'], ["pn", ": "], ["st", '"ok"'], ["pn", ", "], ["st", '"tls"'], ["pn", ": "], ["nu", "1.3"], ["pn", "}"]],
  [],
  [["cm", "# hardening checklist"]],
  [["fn", "enable"], ["pn", "("], ["st", '"fail2ban"'], ["pn", ", "], ["st", '"ufw"'], ["pn", ", "], ["st", '"wazuh-agent"'], ["pn", ")"]],
];
const CODE_COLORS: Record<string, string> = {
  kw: "#c792ea",
  fn: "#82aaff",
  pn: "#d4d4d8",
  ty: "#ffcb6b",
  st: "#c3e88d",
  nu: "#f78c6c",
  cm: "#6b7280",
};

export const paintCode: Painter = (ctx, w, h, t) => {
  ctx.fillStyle = "#0d0e14";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#13141c";
  ctx.fillRect(0, 0, w, 40);
  rr(ctx, 12, 6, 170, 34, 8);
  ctx.fillStyle = "#0d0e14";
  ctx.fill();
  ctx.fillStyle = "#e5e7eb";
  ctx.font = `15px ${MONO}`;
  ctx.fillText("audit.py", 30, 28);
  ctx.fillStyle = "#13141c";
  ctx.fillRect(0, 40, 56, h);

  const active = Math.floor(t * 0.8) % CODE.length;
  ctx.font = `19px ${MONO}`;
  CODE.forEach((line, i) => {
    const y = 76 + i * 34;
    if (i === active) {
      ctx.fillStyle = "rgba(99,102,241,0.14)";
      ctx.fillRect(56, y - 24, w - 56, 34);
    }
    ctx.fillStyle = "#4b5563";
    ctx.textAlign = "right";
    ctx.fillText(String(i + 1), 44, y);
    ctx.textAlign = "left";
    let x = 72;
    for (const [k, s] of line) {
      ctx.fillStyle = CODE_COLORS[k];
      ctx.fillText(s, x, y);
      x += ctx.measureText(s).width;
    }
    if (i === active && Math.floor(t * 2) % 2 === 0) {
      ctx.fillStyle = "#e5e7eb";
      ctx.fillRect(x + 2, y - 18, 2, 22);
    }
  });
  ctx.fillStyle = INDIGO;
  ctx.fillRect(0, h - 26, w, 26);
  ctx.fillStyle = "#fff";
  ctx.font = `13px ${MONO}`;
  ctx.fillText("⎇ main   Python 3.12   ✓ 0 issues", 14, h - 8);
};

const NODES = [
  [0.5, 0.5], [0.22, 0.28], [0.78, 0.26], [0.2, 0.74], [0.8, 0.72], [0.5, 0.18], [0.5, 0.84], [0.1, 0.5], [0.9, 0.5],
];
const EDGES = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [3, 7], [2, 8], [4, 8], [1, 5], [2, 5], [3, 6], [4, 6]];

export const paintNetwork: Painter = (ctx, w, h, t) => {
  ctx.fillStyle = "#06070b";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(99,102,241,0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  const P = (i: number) => [NODES[i][0] * w, 30 + NODES[i][1] * (h - 60)] as const;

  EDGES.forEach(([a, b], i) => {
    const [x1, y1] = P(a);
    const [x2, y2] = P(b);
    ctx.strokeStyle = "rgba(56,189,248,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    // packet
    const p = (t * 0.5 + i * 0.13) % 1;
    ctx.fillStyle = i % 5 === 0 ? "#f87171" : EMERALD;
    ctx.beginPath();
    ctx.arc(x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  NODES.forEach((_, i) => {
    const [x, y] = P(i);
    const pulse = (Math.sin(t * 2 + i) + 1) / 2;
    ctx.beginPath();
    ctx.arc(x, y, (i === 0 ? 26 : 16) + pulse * 6, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? "rgba(99,102,241,0.25)" : "rgba(56,189,248,0.15)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, i === 0 ? 14 : 8, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? INDIGO : SKY;
    ctx.fill();
  });
  // Alert badge
  rr(ctx, 20, 20, 250, 44, 10);
  ctx.fillStyle = "rgba(248,113,113,0.15)";
  ctx.fill();
  ctx.fillStyle = "#fca5a5";
  ctx.font = `600 18px ${MONO}`;
  ctx.fillText(Math.floor(t) % 2 ? "● IDS: 1 alert blocked" : "○ IDS: 1 alert blocked", 34, 48);
  ctx.fillStyle = "#6b7280";
  ctx.font = `15px ${MONO}`;
  ctx.fillText("snort · suricata · 9 hosts · 14 links", 20, h - 18);
};

/* ───────────────────────── Floating phone widgets ───────────────────────── */

export const paintWidgetChart: Painter = (ctx, w, h, t) => {
  ctx.clearRect(0, 0, w, h);
  rr(ctx, 4, 4, w - 8, h - 8, 36);
  ctx.fillStyle = "rgba(20,21,32,0.92)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "#9ca3af";
  ctx.font = `500 30px ${FONT}`;
  ctx.fillText("Active users", 36, 62);
  ctx.fillStyle = "#fff";
  ctx.font = `800 64px ${FONT}`;
  ctx.fillText(`${(12.4 + Math.sin(t) * 0.3).toFixed(1)}k`, 36, 136);
  for (let i = 0; i < 9; i++) {
    const bh = 30 + ((Math.sin(t * 1.6 + i * 0.7) + 1) / 2) * 70;
    rr(ctx, 36 + i * ((w - 72) / 9), h - 36 - bh, (w - 72) / 9 - 10, bh, 8);
    ctx.fillStyle = gradient(ctx, 0, h - 36 - bh, 0, h - 36, SKY, INDIGO);
    ctx.fill();
  }
};

export const paintWidgetNotify: Painter = (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  rr(ctx, 4, 4, w - 8, h - 8, 34);
  ctx.fillStyle = "rgba(20,21,32,0.92)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 3;
  ctx.stroke();
  rr(ctx, 30, 30, h - 60, h - 60, 22);
  ctx.fillStyle = gradient(ctx, 30, 30, h - 30, h - 30, EMERALD, SKY);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = `700 46px ${FONT}`;
  ctx.fillText("✓", 30 + (h - 60) / 2 - 15, h / 2 + 16);
  ctx.font = `700 32px ${FONT}`;
  ctx.fillText("Build succeeded", h + 4, h / 2 - 6);
  ctx.fillStyle = "#9ca3af";
  ctx.font = `500 26px ${FONT}`;
  ctx.fillText("iOS · Android · 2m 14s", h + 4, h / 2 + 34);
};

export const paintWidgetStack: Painter = (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  rr(ctx, 4, 4, w - 8, h - 8, 34);
  ctx.fillStyle = "rgba(20,21,32,0.92)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 3;
  ctx.stroke();
  const chips = [
    ["React Native", INDIGO],
    ["Flutter", SKY],
  ] as const;
  chips.forEach(([label, color], i) => {
    const y = 28 + i * ((h - 40) / 2);
    rr(ctx, 28, y, w - 56, (h - 40) / 2 - 14, 22);
    ctx.fillStyle = `${color}33`;
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = `700 34px ${FONT}`;
    ctx.fillText(label, 52, y + (h - 40) / 4 + 6);
  });
};
