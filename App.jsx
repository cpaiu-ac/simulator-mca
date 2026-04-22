import { useState, useEffect, useRef, useCallback } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');

  :root {
    --bg: #0d1117;
    --panel: #161b22;
    --panel2: #1c2230;
    --border: #2a3548;
    --accent: #00d4ff;
    --accent2: #0099cc;
    --green: #00ff88;
    --yellow: #ffcc00;
    --red: #ff3355;
    --orange: #ff8800;
    --text: #c9d1d9;
    --text-dim: #6e7f96;
    --font-mono: 'Share Tech Mono', monospace;
    --font-display: 'Orbitron', sans-serif;
    --font-ui: 'Rajdhani', sans-serif;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-ui); }

  .srn-root {
    min-height: 100vh;
    background: var(--bg);
    background-image: 
      radial-gradient(ellipse at 20% 20%, rgba(0,212,255,0.04) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 80%, rgba(0,255,136,0.03) 0%, transparent 50%),
      repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(42,53,72,0.3) 39px, rgba(42,53,72,0.3) 40px),
      repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(42,53,72,0.3) 39px, rgba(42,53,72,0.3) 40px);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--panel);
    border: 1px solid var(--border);
    border-top: 3px solid var(--accent);
    border-radius: 4px;
    padding: 12px 20px;
  }

  .header-title {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 900;
    color: var(--accent);
    letter-spacing: 3px;
    text-shadow: 0 0 20px rgba(0,212,255,0.5);
  }

  .header-sub {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-dim);
    letter-spacing: 2px;
    margin-top: 2px;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .time-display {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--accent);
    background: rgba(0,212,255,0.06);
    padding: 6px 12px;
    border: 1px solid rgba(0,212,255,0.2);
    border-radius: 2px;
  }

  .main-grid {
    display: grid;
    grid-template-columns: 280px 1fr 260px;
    gap: 12px;
    flex: 1;
  }

  .panel-box {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
  }

  .panel-header {
    background: var(--panel2);
    border-bottom: 1px solid var(--border);
    padding: 8px 14px;
    font-family: var(--font-display);
    font-size: 10px;
    font-weight: 700;
    color: var(--accent);
    letter-spacing: 2px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .panel-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 6px var(--accent);
  }

  .panel-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  /* Gauge */
  .gauge-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .gauge-svg { filter: drop-shadow(0 0 10px rgba(0,212,255,0.15)); }

  .rpm-display {
    font-family: var(--font-display);
    font-size: 36px;
    font-weight: 900;
    color: var(--accent);
    text-shadow: 0 0 30px rgba(0,212,255,0.6);
    letter-spacing: 4px;
    text-align: center;
  }

  .rpm-unit {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-dim);
    letter-spacing: 3px;
    text-align: center;
  }

  /* Setpoint */
  .setpoint-wrap {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .label {
    font-family: var(--font-ui);
    font-size: 11px;
    font-weight: 600;
    color: var(--text-dim);
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .slider-track {
    position: relative;
    height: 6px;
    background: rgba(255,255,255,0.06);
    border-radius: 3px;
    cursor: pointer;
  }

  .slider-fill {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    background: linear-gradient(90deg, var(--accent2), var(--accent));
    border-radius: 3px;
    box-shadow: 0 0 8px rgba(0,212,255,0.5);
    pointer-events: none;
  }

  input[type=range] {
    width: 100%;
    -webkit-appearance: none;
    background: transparent;
    cursor: pointer;
  }

  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--accent);
    border: 3px solid var(--bg);
    box-shadow: 0 0 10px rgba(0,212,255,0.8);
    margin-top: -6px;
    cursor: grab;
  }

  input[type=range]::-webkit-slider-runnable-track {
    height: 6px;
    background: rgba(255,255,255,0.06);
    border-radius: 3px;
  }

  .setpoint-val {
    font-family: var(--font-mono);
    font-size: 20px;
    color: var(--accent);
    text-align: center;
    letter-spacing: 3px;
  }

  /* Buttons */
  .btn-start {
    background: linear-gradient(135deg, #00aa44, #00ff88);
    border: none;
    border-radius: 4px;
    padding: 12px;
    font-family: var(--font-display);
    font-size: 12px;
    font-weight: 700;
    color: #000;
    letter-spacing: 3px;
    cursor: pointer;
    width: 100%;
    transition: all 0.2s;
    box-shadow: 0 0 15px rgba(0,255,136,0.3);
  }

  .btn-start:hover { box-shadow: 0 0 25px rgba(0,255,136,0.5); transform: translateY(-1px); }
  .btn-start.active { background: linear-gradient(135deg, #cc0033, #ff3355); color: #fff; box-shadow: 0 0 20px rgba(255,51,85,0.4); }

  .btn-reset {
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 8px;
    font-family: var(--font-ui);
    font-size: 11px;
    font-weight: 600;
    color: var(--text-dim);
    letter-spacing: 2px;
    cursor: pointer;
    width: 100%;
    transition: all 0.2s;
    text-transform: uppercase;
  }

  .btn-reset:hover { border-color: var(--accent); color: var(--accent); }

  /* LEDs / Signaling */
  .led-row {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .led-item {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(255,255,255,0.02);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 10px 12px;
    transition: all 0.3s;
  }

  .led-item.active-warn { border-color: var(--yellow); background: rgba(255,204,0,0.05); }
  .led-item.active-prot { border-color: var(--red); background: rgba(255,51,85,0.08); animation: blink-border 0.5s infinite; }
  .led-item.active-ok { border-color: var(--green); background: rgba(0,255,136,0.04); }

  @keyframes blink-border {
    0%, 100% { border-color: var(--red); }
    50% { border-color: rgba(255,51,85,0.3); }
  }

  .led-bulb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    flex-shrink: 0;
    border: 2px solid rgba(255,255,255,0.1);
    transition: all 0.2s;
  }

  .led-bulb.off { background: rgba(255,255,255,0.06); }
  .led-bulb.green { background: var(--green); box-shadow: 0 0 12px var(--green), 0 0 24px rgba(0,255,136,0.4); border-color: #00cc66; }
  .led-bulb.yellow { background: var(--yellow); box-shadow: 0 0 12px var(--yellow), 0 0 24px rgba(255,204,0,0.4); border-color: #cc9900; animation: pulse-y 0.8s infinite; }
  .led-bulb.red { background: var(--red); box-shadow: 0 0 12px var(--red), 0 0 24px rgba(255,51,85,0.5); border-color: #cc0022; animation: pulse-r 0.4s infinite; }
  .led-bulb.orange { background: var(--orange); box-shadow: 0 0 12px var(--orange); border-color: #cc6600; }

  @keyframes pulse-y { 0%,100%{opacity:1} 50%{opacity:0.5} }
  @keyframes pulse-r { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .led-text { flex: 1; }
  .led-label { font-family: var(--font-ui); font-size: 12px; font-weight: 600; color: var(--text); letter-spacing: 1px; }
  .led-val { font-family: var(--font-mono); font-size: 10px; color: var(--text-dim); margin-top: 2px; }

  /* Chart */
  .chart-wrap {
    background: rgba(0,0,0,0.3);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 12px;
    position: relative;
  }

  .chart-title {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-dim);
    letter-spacing: 2px;
    margin-bottom: 8px;
  }

  canvas {
    display: block;
    border-radius: 2px;
  }

  /* Stats */
  .stats-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .stat-box {
    background: rgba(0,0,0,0.3);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 10px 12px;
    text-align: center;
  }

  .stat-label { font-family: var(--font-mono); font-size: 9px; color: var(--text-dim); letter-spacing: 2px; }
  .stat-val { font-family: var(--font-display); font-size: 16px; font-weight: 700; color: var(--accent); margin-top: 4px; letter-spacing: 2px; }
  .stat-val.warn { color: var(--yellow); }
  .stat-val.danger { color: var(--red); }
  .stat-val.ok { color: var(--green); }

  /* Status bar */
  .status-bar {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 8px 16px;
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .status-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-dim);
  }

  .status-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 6px var(--green);
  }

  .status-dot.warn { background: var(--yellow); box-shadow: 0 0 6px var(--yellow); }
  .status-dot.danger { background: var(--red); box-shadow: 0 0 6px var(--red); animation: pulse-r 0.4s infinite; }
  .status-dot.off { background: var(--text-dim); box-shadow: none; }

  .noise-toggle {
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text-dim);
    font-family: var(--font-mono);
    font-size: 10px;
    padding: 4px 10px;
    border-radius: 3px;
    cursor: pointer;
    letter-spacing: 1px;
    transition: all 0.2s;
  }
  .noise-toggle:hover, .noise-toggle.on { border-color: var(--accent); color: var(--accent); }

  .alarm-log {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 120px;
    overflow-y: auto;
  }

  .alarm-entry {
    font-family: var(--font-mono);
    font-size: 10px;
    padding: 4px 8px;
    border-radius: 2px;
    border-left: 3px solid var(--text-dim);
    background: rgba(255,255,255,0.02);
    color: var(--text-dim);
  }

  .alarm-entry.warn { border-left-color: var(--yellow); color: var(--yellow); background: rgba(255,204,0,0.04); }
  .alarm-entry.prot { border-left-color: var(--red); color: var(--red); background: rgba(255,51,85,0.06); }
  .alarm-entry.ok { border-left-color: var(--green); color: var(--green); background: rgba(0,255,136,0.04); }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .deviation-bar-wrap {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .dev-bar-bg {
    height: 8px;
    background: rgba(255,255,255,0.05);
    border-radius: 4px;
    position: relative;
    overflow: hidden;
  }

  .dev-bar-center {
    position: absolute;
    left: 50%;
    top: 0;
    width: 1px;
    height: 100%;
    background: rgba(255,255,255,0.2);
  }

  .dev-bar-fill {
    position: absolute;
    top: 0;
    height: 100%;
    border-radius: 4px;
    transition: all 0.1s;
  }

  .mode-badge {
    font-family: var(--font-mono);
    font-size: 10px;
    padding: 3px 10px;
    border-radius: 20px;
    border: 1px solid;
    letter-spacing: 2px;
  }
`;

function GaugeSVG({ value, max = 3000, setpoint, signalLow, signalHigh }) {
  const angle = (value / max) * 240 - 120;
  const cx = 120, cy = 120, r = 95;

  const polarToXY = (angleDeg, radius) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const arcPath = (startDeg, endDeg, radius) => {
    const s = polarToXY(startDeg, radius);
    const e = polarToXY(endDeg, radius);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${large} 1 ${e.x} ${e.y}`;
  };

  const needleEnd = polarToXY(angle, 80);
  const needleBack = polarToXY(angle + 180, 12);

  const spAngle = (setpoint / max) * 240 - 120;
  const spPos = polarToXY(spAngle, r + 6);

  const signLowA = (signalLow / max) * 240 - 120;
  const signHighA = (signalHigh / max) * 240 - 120;

  const color = value > signalHigh ? "#ff3355" : value < signalLow ? "#ffcc00" : "#00d4ff";

  const ticks = Array.from({ length: 7 }, (_, i) => {
    const tickAngle = -120 + i * 40;
    const inner = polarToXY(tickAngle, r - 12);
    const outer = polarToXY(tickAngle, r);
    const label = polarToXY(tickAngle, r - 22);
    return { inner, outer, label, val: Math.round((i / 6) * max) };
  });

  return (
    <svg width={240} height={200} viewBox="0 0 240 200" className="gauge-svg">
      {/* Background arc */}
      <path d={arcPath(-120, 120, r)} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={14} strokeLinecap="round" />

      {/* Green zone (±2%) */}
      <path d={arcPath(signLowA, signHighA, r)} fill="none" stroke="rgba(0,255,136,0.2)" strokeWidth={14} />

      {/* Value arc */}
      <path d={arcPath(-120, angle, r)} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 4px ${color})` }} />

      {/* Setpoint marker */}
      {setpoint > 0 && (
        <>
          <line
            x1={polarToXY(spAngle, r - 8).x} y1={polarToXY(spAngle, r - 8).y}
            x2={polarToXY(spAngle, r + 4).x} y2={polarToXY(spAngle, r + 4).y}
            stroke="#ffcc00" strokeWidth={3} strokeLinecap="round"
          />
          <circle cx={spPos.x} cy={spPos.y} r={4} fill="#ffcc00" opacity={0.9} />
        </>
      )}

      {/* Ticks & labels */}
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={t.inner.x} y1={t.inner.y} x2={t.outer.x} y2={t.outer.y}
            stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />
          <text x={t.label.x} y={t.label.y + 4} textAnchor="middle"
            fill="rgba(255,255,255,0.35)" fontSize={9} fontFamily="Share Tech Mono">
            {t.val}
          </text>
        </g>
      ))}

      {/* Needle */}
      <line x1={needleBack.x} y1={needleBack.y} x2={needleEnd.x} y2={needleEnd.y}
        stroke={color} strokeWidth={3} strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
      <circle cx={cx} cy={cy} r={8} fill={color} style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
      <circle cx={cx} cy={cy} r={4} fill="#0d1117" />
    </svg>
  );
}

function WaveformChart({ data, setpoint, signalLow, signalHigh }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;

    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 6; i++) {
      const y = (i / 6) * H;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    for (let i = 0; i <= 10; i++) {
      const x = (i / 10) * W;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }

    const toY = (v) => H - (v / 3000) * H;

    // Danger zones
    ctx.fillStyle = "rgba(255,51,85,0.04)";
    ctx.fillRect(0, 0, W, toY(2940));
    ctx.fillRect(0, toY(60), W, H - toY(60));

    // Signal band
    ctx.fillStyle = "rgba(0,255,136,0.05)";
    ctx.fillRect(0, toY(signalHigh), W, toY(signalHigh) - toY(signalLow) < 0 ? H : toY(signalLow) - toY(signalHigh));

    // Setpoint line
    if (setpoint > 0) {
      ctx.strokeStyle = "rgba(255,204,0,0.5)";
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 3]);
      const spY = toY(setpoint);
      ctx.beginPath(); ctx.moveTo(0, spY); ctx.lineTo(W, spY); ctx.stroke();
      ctx.setLineDash([]);
    }

    // Signal lines
    ctx.strokeStyle = "rgba(0,255,136,0.3)";
    ctx.lineWidth = 1;
    [signalLow, signalHigh].forEach(v => {
      if (v > 0 && v < 3000) {
        const y = toY(v);
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
    });

    // Waveform
    if (data.length < 2) return;
    const step = W / (data.length - 1);

    ctx.lineWidth = 2;
    ctx.strokeStyle = "#00d4ff";
    ctx.shadowColor = "#00d4ff";
    ctx.shadowBlur = 6;
    ctx.beginPath();
    data.forEach((v, i) => {
      const x = i * step;
      const y = toY(v);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;
  }, [data, setpoint, signalLow, signalHigh]);

  return <canvas ref={canvasRef} width={580} height={160} style={{ width: "100%", height: 160 }} />;
}

export default function App() {
  const [running, setRunning] = useState(false);
  const [setpoint, setSetpoint] = useState(1500);
  const [currentRPM, setCurrentRPM] = useState(0);
  const [history, setHistory] = useState(Array(100).fill(0));
  const [noise, setNoise] = useState(true);
  const [alarms, setAlarms] = useState([]);
  const [time, setTime] = useState(new Date());
  const [protectionTripped, setProtectionTripped] = useState(false);
  const [maxRPM, setMaxRPM] = useState(0);
  const [minRPM, setMinRPM] = useState(9999);

  const targetRef = useRef(0);
  const currentRef = useRef(0);

  const signalLow = setpoint * 0.98;
  const signalHigh = setpoint * 1.02;
  const deviation = setpoint > 0 ? ((currentRPM - setpoint) / setpoint) * 100 : 0;

  const addAlarm = useCallback((msg, type) => {
    const ts = new Date().toLocaleTimeString("ro-RO");
    setAlarms(prev => [{ msg, type, ts }, ...prev].slice(0, 20));
  }, []);

  // Clock
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Simulation loop
  useEffect(() => {
    if (!running) {
      targetRef.current = 0;
      return;
    }
    targetRef.current = setpoint;
  }, [running, setpoint]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!running) {
        const decay = currentRef.current * 0.92;
        currentRef.current = decay < 1 ? 0 : decay;
        setCurrentRPM(Math.round(currentRef.current));
        setHistory(h => [...h.slice(1), Math.round(currentRef.current)]);
        return;
      }

      if (protectionTripped) return;

      const target = targetRef.current;
      const cur = currentRef.current;
      const diff = target - cur;
      const step = diff * 0.08;
      const noiseVal = noise ? (Math.random() - 0.5) * target * 0.025 : 0;
      const newVal = Math.max(0, Math.min(3200, cur + step + noiseVal));

      currentRef.current = newVal;
      const rounded = Math.round(newVal);
      setCurrentRPM(rounded);
      setHistory(h => [...h.slice(1), rounded]);

      setMaxRPM(p => Math.max(p, rounded));
      setMinRPM(p => rounded > 0 ? Math.min(p, rounded) : p);

      // Protection check
      if (rounded > 3000) {
        setProtectionTripped(true);
        setRunning(false);
        addAlarm(`PROTECȚIE DECLANȘATĂ – ${rounded} RPM > 3000 RPM`, "prot");
      }
    }, 100);
    return () => clearInterval(interval);
  }, [running, noise, protectionTripped, addAlarm]);

  // Signaling events
  const prevState = useRef({ warn: false });
  useEffect(() => {
    const isWarn = currentRPM > signalHigh || (currentRPM < signalLow && currentRPM > 0 && setpoint > 0);
    if (isWarn && !prevState.current.warn && running) {
      const dir = currentRPM > signalHigh ? "DEPĂȘIRE +" : "DEPĂȘIRE -";
      addAlarm(`${dir}2% – Viteză: ${currentRPM} RPM (SP: ${setpoint})`, "warn");
    }
    prevState.current.warn = isWarn;
  }, [currentRPM, signalLow, signalHigh, running, setpoint, addAlarm]);

  const handleStartStop = () => {
    if (protectionTripped) return;
    if (!running) {
      addAlarm(`Sistem PORNIT – Setpoint: ${setpoint} RPM`, "ok");
      setMaxRPM(0);
      setMinRPM(9999);
    } else {
      addAlarm(`Sistem OPRIT – Viteză finală: ${currentRPM} RPM`, "ok");
    }
    setRunning(r => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setProtectionTripped(false);
    currentRef.current = 0;
    setCurrentRPM(0);
    setHistory(Array(100).fill(0));
    setMaxRPM(0);
    setMinRPM(9999);
    addAlarm("Sistem RESETAT", "ok");
  };

  const ledOk = running && currentRPM >= signalLow && currentRPM <= signalHigh && currentRPM > 50;
  const ledWarnHigh = running && currentRPM > signalHigh;
  const ledWarnLow = running && currentRPM < signalLow && currentRPM > 50 && setpoint > 0;
  const ledProt = protectionTripped;

  const devPct = Math.min(100, Math.abs(deviation));
  const devColor = Math.abs(deviation) > 5 ? "#ff3355" : Math.abs(deviation) > 2 ? "#ffcc00" : "#00ff88";

  return (
    <div className="srn-root">
      <style>{STYLE}</style>

      {/* Header */}
      <div className="header">
        <div>
          <div className="header-title">SRN — VITEZĂ MCA</div>
          <div className="header-sub">SISTEM DE REGLARE NUMERICĂ · 0–3000 RPM · LabVIEW SIM</div>
        </div>
        <div className="header-right">
          <span className={`mode-badge ${running ? "ok" : ""}`}
            style={{ borderColor: running ? "#00ff88" : "#2a3548", color: running ? "#00ff88" : "#6e7f96" }}>
            {protectionTripped ? "PROTECȚIE" : running ? "FUNCȚIONAL" : "OPRIT"}
          </span>
          <div className="time-display">{time.toLocaleTimeString("ro-RO")}</div>
        </div>
      </div>

      {/* Main grid */}
      <div className="main-grid">

        {/* Left – Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="panel-box">
            <div className="panel-header"><span className="panel-dot" />TURAȚIE CURENTĂ</div>
            <div className="panel-body">
              <div className="gauge-wrap">
                <GaugeSVG value={currentRPM} max={3000} setpoint={setpoint}
                  signalLow={signalLow} signalHigh={signalHigh} />
                <div className="rpm-display">{currentRPM.toString().padStart(4, "0")}</div>
                <div className="rpm-unit">ROT / MIN (RPM)</div>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-header"><span className="panel-dot" />SETPOINT</div>
            <div className="panel-body">
              <div className="setpoint-val">{setpoint} RPM</div>
              <div className="setpoint-wrap">
                <input type="range" min={0} max={3000} step={50}
                  value={setpoint} onChange={e => setSetpoint(Number(e.target.value))} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="label">0</span><span className="label">3000</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {[750, 1500, 2000, 2500].map(v => (
                  <button key={v} onClick={() => setSetpoint(v)}
                    style={{ flex: 1, background: setpoint === v ? "rgba(0,212,255,0.15)" : "transparent",
                      border: `1px solid ${setpoint === v ? "var(--accent)" : "var(--border)"}`,
                      color: setpoint === v ? "var(--accent)" : "var(--text-dim)",
                      borderRadius: 3, padding: "5px 4px", fontFamily: "var(--font-mono)",
                      fontSize: 10, cursor: "pointer", letterSpacing: 1 }}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-header"><span className="panel-dot" />CONTROL</div>
            <div className="panel-body">
              <button className={`btn-start ${running ? "active" : ""}`}
                onClick={handleStartStop} disabled={protectionTripped}>
                {running ? "⏹ STOP" : "▶ START"}
              </button>
              <button className="btn-reset" onClick={handleReset}>↺ RESET / ACKNOWLEDGE</button>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="label">ZGOMOT SIMULAT</span>
                <button className={`noise-toggle ${noise ? "on" : ""}`}
                  onClick={() => setNoise(n => !n)}>{noise ? "ON" : "OFF"}</button>
              </div>
            </div>
          </div>
        </div>

        {/* Center – Chart + Stats */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="panel-box" style={{ flex: 1 }}>
            <div className="panel-header"><span className="panel-dot" />WAVEFORM CHART — EVOLUȚIE VITEZĂ</div>
            <div className="panel-body">
              <div className="chart-wrap">
                <div className="chart-title">
                  VITEZĂ RPM vs TIMP · SP={setpoint} · ±2%=[{Math.round(signalLow)},{Math.round(signalHigh)}]
                </div>
                <WaveformChart data={history} setpoint={setpoint}
                  signalLow={signalLow} signalHigh={signalHigh} />
                <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
                  {[
                    { color: "#00d4ff", label: "Viteză curentă" },
                    { color: "#ffcc00", label: "Setpoint" },
                    { color: "#00ff88", label: "Zonă ±2%" },
                    { color: "#ff3355", label: "Limită protecție" },
                  ].map(({ color, label }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 16, height: 2, background: color, borderRadius: 1 }} />
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--text-dim)" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deviation bar */}
              <div className="deviation-bar-wrap">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="label">ABATERE FAȚĂ DE SETPOINT</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 13,
                    color: Math.abs(deviation) > 2 ? devColor : "var(--text-dim)" }}>
                    {deviation > 0 ? "+" : ""}{deviation.toFixed(2)}%
                  </span>
                </div>
                <div className="dev-bar-bg">
                  <div className="dev-bar-center" />
                  <div className="dev-bar-fill" style={{
                    left: deviation >= 0 ? "50%" : `${50 - devPct / 2}%`,
                    width: `${devPct / 2}%`,
                    background: devColor,
                    boxShadow: `0 0 6px ${devColor}`,
                  }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="label">-5%</span>
                  <span className="label">-2%</span>
                  <span className="label">0</span>
                  <span className="label">+2%</span>
                  <span className="label">+5%</span>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-box">
                  <div className="stat-label">RPM CURENT</div>
                  <div className={`stat-val ${ledProt ? "danger" : ledWarnHigh || ledWarnLow ? "warn" : ledOk ? "ok" : ""}`}>
                    {currentRPM}
                  </div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">SETPOINT</div>
                  <div className="stat-val">{setpoint}</div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">MAX ÎNREG.</div>
                  <div className={`stat-val ${maxRPM > 3000 ? "danger" : ""}`}>{maxRPM > 0 ? maxRPM : "—"}</div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">MIN ÎNREG.</div>
                  <div className="stat-val">{minRPM < 9999 ? minRPM : "—"}</div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">LIMITĂ +2%</div>
                  <div className="stat-val" style={{ color: "var(--yellow)", fontSize: 13 }}>{setpoint > 0 ? Math.round(signalHigh) : "—"}</div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">LIMITĂ -2%</div>
                  <div className="stat-val" style={{ color: "var(--yellow)", fontSize: 13 }}>{setpoint > 0 ? Math.round(signalLow) : "—"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right – LEDs + Alarms */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="panel-box">
            <div className="panel-header"><span className="panel-dot" />SEMNALIZĂRI & PROTECȚII</div>
            <div className="panel-body">
              <div className="led-row">

                <div className={`led-item ${ledOk ? "active-ok" : ""}`}>
                  <div className={`led-bulb ${ledOk ? "green" : "off"}`} />
                  <div className="led-text">
                    <div className="led-label">FUNCȚIONARE NORMALĂ</div>
                    <div className="led-val">V ∈ [SP ± 2%]</div>
                  </div>
                </div>

                <div className={`led-item ${ledWarnHigh ? "active-warn" : ""}`}>
                  <div className={`led-bulb ${ledWarnHigh ? "yellow" : "off"}`} />
                  <div className="led-text">
                    <div className="led-label">DEPĂȘIRE +2%</div>
                    <div className="led-val">V &gt; {setpoint > 0 ? Math.round(signalHigh) : "—"} RPM</div>
                  </div>
                </div>

                <div className={`led-item ${ledWarnLow ? "active-warn" : ""}`}>
                  <div className={`led-bulb ${ledWarnLow ? "yellow" : "off"}`} />
                  <div className="led-text">
                    <div className="led-label">DEPĂȘIRE -2%</div>
                    <div className="led-val">V &lt; {setpoint > 0 ? Math.round(signalLow) : "—"} RPM</div>
                  </div>
                </div>

                <div className={`led-item ${ledProt ? "active-prot" : ""}`}>
                  <div className={`led-bulb ${ledProt ? "red" : "off"}`} />
                  <div className="led-text">
                    <div className="led-label">PROTECȚIE ACTIVATĂ</div>
                    <div className="led-val">V &gt; 3000 RPM → OPRIRE</div>
                  </div>
                </div>

              </div>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12 }}>
                <div className="label" style={{ marginBottom: 8 }}>LIMITE SEMNALIZARE</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[
                    { l: "Protecție MAX", v: "3000 RPM", c: "#ff3355" },
                    { l: "Semnal +2%", v: setpoint > 0 ? `${Math.round(signalHigh)} RPM` : "—", c: "#ffcc00" },
                    { l: "Setpoint", v: `${setpoint} RPM`, c: "#00d4ff" },
                    { l: "Semnal -2%", v: setpoint > 0 ? `${Math.round(signalLow)} RPM` : "—", c: "#ffcc00" },
                    { l: "Protecție MIN", v: "0 RPM", c: "#ff3355" },
                  ].map(({ l, v, c }) => (
                    <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>{l}</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: c }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="panel-box" style={{ flex: 1 }}>
            <div className="panel-header"><span className="panel-dot" />JURNAL ALARME</div>
            <div className="panel-body">
              <div className="alarm-log">
                {alarms.length === 0 && (
                  <div className="alarm-entry">Nicio alarmă înregistrată</div>
                )}
                {alarms.map((a, i) => (
                  <div key={i} className={`alarm-entry ${a.type}`}>
                    [{a.ts}] {a.msg}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="status-bar">
        <div className="status-item">
          <div className={`status-dot ${protectionTripped ? "danger" : running ? "" : "off"}`} />
          <span>DAQ: {running ? "ACTIV" : "INACTIV"}</span>
        </div>
        <div className="status-item">
          <div className={`status-dot ${ledWarnHigh || ledWarnLow ? "warn" : ""}`} />
          <span>SEMNAL: {ledWarnHigh ? "+2% DEPĂȘIT" : ledWarnLow ? "-2% DEPĂȘIT" : "NORMAL"}</span>
        </div>
        <div className="status-item">
          <div className={`status-dot ${ledProt ? "danger" : ""}`} />
          <span>PROTECȚIE: {ledProt ? "DECLANȘATĂ" : "OK"}</span>
        </div>
        <div className="status-item" style={{ marginLeft: "auto" }}>
          <span style={{ color: "var(--accent)" }}>SAIP · SRN MCA · [0–3000] RPM · ±2% SEMNALIZĂRI</span>
        </div>
      </div>
    </div>
  );
}
