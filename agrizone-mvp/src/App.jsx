import React, { useMemo, useState } from "react";
import "./index.css";

const tabs = [
  { key: "home", label: "Home", icon: "⌂" },
  { key: "globe", label: "Globe", icon: "◎" },
  { key: "maps", label: "Maps", icon: "▦" },
  { key: "network", label: "Connect", icon: "◌" },
];

export default function App() {
  const [tab, setTab] = useState("home");
  const [crop, setCrop] = useState("Strawberries");

  const cropState = useMemo(
    () => ({
      Strawberries: {
        risk: "High Risk",
        alert: "Strawberry viability is declining in your region.",
        detail: "Warming, water stress, and heat volatility are pushing long-term suitability down.",
        score: 22,
        pivots: [
          { name: "Valencia Oranges", score: 92, trend: "+18% demand" },
          { name: "Blueberries", score: 74, trend: "+11% demand" },
          { name: "Figs", score: 61, trend: "+8% demand" },
        ],
      },
      Almonds: {
        risk: "Moderate Risk",
        alert: "Almond water intensity is becoming harder to sustain.",
        detail: "Long-term drought pressure and irrigation strain are reducing resilience.",
        score: 41,
        pivots: [
          { name: "Olives", score: 88, trend: "+13% demand" },
          { name: "Pistachios", score: 79, trend: "+10% demand" },
          { name: "Figs", score: 63, trend: "+8% demand" },
        ],
      },
      Grapes: {
        risk: "Moderate Risk",
        alert: "Heat spikes may affect grape quality consistency over time.",
        detail: "Yield may remain possible, but quality and predictability are getting riskier.",
        score: 48,
        pivots: [
          { name: "Olives", score: 81, trend: "+13% demand" },
          { name: "Citrus", score: 69, trend: "+9% demand" },
          { name: "Figs", score: 66, trend: "+8% demand" },
        ],
      },
    }),
    []
  );

  const current = cropState[crop];

  return (
    <div className="app-shell">
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-status">
          <span>9:41</span>
          <span>AgriZone MVP</span>
        </div>

        <div className="screen-scroll">
          {tab === "home" && <HomeScreen crop={crop} setCrop={setCrop} current={current} />}
          {tab === "globe" && <GlobeScreen crop={crop} current={current} />}
          {tab === "maps" && <MapsScreen crop={crop} current={current} />}
          {tab === "network" && <NetworkScreen />}
        </div>

        <nav className="bottom-nav">
          {tabs.map((item) => (
            <button
              key={item.key}
              className={`nav-item ${tab === item.key ? "active" : ""}`}
              onClick={() => setTab(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

function HomeScreen({ crop, setCrop, current }) {
  return (
    <div className="screen">
      <Header title="AgriZone" subtitle="Climate-smart crop pivots" />

      <div className="hero-card gradient-card">
        <div>
          <div className="eyebrow">Farmer Dashboard</div>
          <h2>Santa Maria Valley, CA</h2>
          <p>Climate pressure is changing what this region can grow profitably.</p>
        </div>
        <div className="temp-pill">72°F · Sunny</div>
      </div>

      <div className="card">
        <div className="row spread center">
          <div>
            <div className="section-label">Legacy Crop</div>
            <select className="input" value={crop} onChange={(e) => setCrop(e.target.value)}>
              <option>Strawberries</option>
              <option>Almonds</option>
              <option>Grapes</option>
            </select>
          </div>
          <div className="risk-chip">{current.risk}</div>
        </div>

        <div className="alert-box">
          <div className="emoji-circle">🍓</div>
          <div>
            <strong>{current.alert}</strong>
            <p>{current.detail}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="row spread center">
          <div>
            <div className="section-title">Top Pivot Recommendations</div>
            <div className="muted">Ranked by climate fit, water pressure, and market potential</div>
          </div>
        </div>

        <div className="stack">
          {current.pivots.map((item) => (
            <div className="pivot-row" key={item.name}>
              <div>
                <strong>{item.name}</strong>
                <div className="muted small">{item.trend}</div>
              </div>
              <div className="pivot-score">{item.score}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mini-grid">
        <div className="card compact-card">
          <div className="section-title">Suitability Shift</div>
          <BarComparison current={current} crop={crop} />
        </div>
        <div className="card compact-card">
          <div className="section-title">Regional Signal</div>
          <MiniHeatMatrix />
        </div>
      </div>
    </div>
  );
}

function GlobeScreen({ crop, current }) {
  return (
    <div className="screen">
      <Header title="Global Climate Lens" subtitle="World-scale visualization" />

      <div className="card globe-card">
        <div className="row spread center">
          <div>
            <div className="section-title">Global Agricultural Risk Map</div>
            <div className="muted">Hotter regions = stronger projected crop pressure</div>
          </div>
          <div className="legend-pill">Live model preview</div>
        </div>
        <WorldMap />
      </div>

      <div className="mini-grid">
        <div className="card compact-card">
          <div className="section-title">Regional Hotspots</div>
          <div className="stack tight">
            <StatLine label="Southwestern U.S." value="High heat stress" />
            <StatLine label="Southern Europe" value="Water scarcity rising" />
            <StatLine label="Northern India" value="Temperature volatility" />
            <StatLine label="Southeast Brazil" value="Rainfall irregularity" />
          </div>
        </div>

        <div className="card compact-card">
          <div className="section-title">Current Crop Signal</div>
          <div className="big-score">{current.score}%</div>
          <div className="muted center-text">Projected future suitability for {crop}</div>
          <RadialMeter score={current.score} />
        </div>
      </div>

      <div className="card compact-card">
        <div className="section-title">Global Opportunity Snapshot</div>
        <WorldOpportunityBars />
      </div>
    </div>
  );
}

function MapsScreen({ crop, current }) {
  return (
    <div className="screen">
      <Header title="Data Maps + Visualizations" subtitle="Phone-first analytics" />

      <div className="card">
        <div className="section-title">Regional Opportunity Map</div>
        <div className="muted">Santa Maria Valley and nearby crop transition signals</div>
        <RegionalMap />
      </div>

      <div className="card">
        <div className="section-title">Climate Layers</div>
        <div className="layer-grid">
          <LayerCard title="Rainfall Trend" value="-18%" tone="cool" />
          <LayerCard title="Heat Increase" value="+1.6°C" tone="warm" />
          <LayerCard title="Water Stress" value="High" tone="warn" />
          <LayerCard title="Market Outlook" value="Favorable" tone="good" />
        </div>
      </div>

      <div className="mini-grid">
        <div className="card compact-card">
          <div className="section-title">Crop Comparison</div>
          <BarComparison current={current} crop={crop} />
        </div>
        <div className="card compact-card">
          <div className="section-title">Monthly Stress Pattern</div>
          <SparkMap />
        </div>
      </div>
    </div>
  );
}

function NetworkScreen() {
  return (
    <div className="screen">
      <Header title="AgriZone Connect" subtitle="Buyers, funders, and growers" />

      <div className="card">
        <div className="section-title">Matched Buyers</div>
        <ConnectionCard name="FreshFields Organics" meta="Organic Produce Distributor" score="92% match" />
        <ConnectionCard name="Sunrise Foods" meta="Retail & Grocery Buyer" score="87% match" />
        <ConnectionCard name="Nature's Basket" meta="Specialty Produce Market" score="81% match" />
      </div>

      <div className="card">
        <div className="section-title">Investor + Funding Routes</div>
        <ConnectionCard name="GreenHarvest Capital" meta="Climate Resilient Agriculture" score="High fit" />
        <ConnectionCard name="TerraNova Ventures" meta="Food Systems & Adaptation" score="High fit" />
        <ConnectionCard name="Transition Grant Portal" meta="Regional funding support" score="Open now" />
      </div>

      <div className="card compact-card center-text">
        <div className="section-title">Outcome</div>
        <p className="muted">AgriZone does not just show risk. It helps growers move from climate pressure to actual action.</p>
      </div>
    </div>
  );
}

function Header({ title, subtitle }) {
  return (
    <div className="screen-header">
      <div>
        <div className="brand-row">
          <div className="brand-logo">🌿</div>
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConnectionCard({ name, meta, score }) {
  return (
    <div className="connection-card">
      <div>
        <strong>{name}</strong>
        <div className="muted small">{meta}</div>
      </div>
      <div className="mini-chip">{score}</div>
    </div>
  );
}

function LayerCard({ title, value, tone }) {
  return (
    <div className={`layer-card ${tone}`}>
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function StatLine({ label, value }) {
  return (
    <div className="stat-line">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function BarComparison({ current, crop }) {
  const rows = [
    ...current.pivots.map((p) => ({ name: p.name, value: p.score, accent: false })),
    { name: crop, value: current.score, accent: true },
  ];

  return (
    <div className="stack tight">
      {rows.map((row) => (
        <div key={row.name}>
          <div className="row spread small-gap">
            <span className="small">{row.name}</span>
            <strong className="small">{row.value}%</strong>
          </div>
          <div className="bar-track">
            <div className={`bar-fill ${row.accent ? "accent" : ""}`} style={{ width: `${row.value}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function MiniHeatMatrix() {
  const shades = [
    ["a", "b", "c", "d", "e"],
    ["b", "c", "d", "e", "c"],
    ["a", "c", "e", "d", "b"],
    ["b", "d", "e", "c", "a"],
  ];

  return (
    <div className="matrix">
      {shades.flat().map((tone, i) => (
        <div key={i} className={`matrix-cell ${tone}`} />
      ))}
    </div>
  );
}

function SparkMap() {
  const values = [24, 36, 41, 55, 63, 58, 72, 66, 61, 49, 38, 29];
  return (
    <div className="spark-wrap">
      {values.map((v, i) => (
        <div key={i} className="spark-col-wrap">
          <div className="spark-col" style={{ height: `${v}%` }} />
        </div>
      ))}
    </div>
  );
}

function RadialMeter({ score }) {
  const angle = Math.max(0, Math.min(100, score)) * 3.6;
  return (
    <div className="radial-wrap">
      <div
        className="radial"
        style={{ background: `conic-gradient(#19a35b 0deg ${angle}deg, #e5efe5 ${angle}deg 360deg)` }}
      >
        <div className="radial-inner">{score}%</div>
      </div>
    </div>
  );
}

function WorldOpportunityBars() {
  const rows = [
    ["North America", 78],
    ["Europe", 71],
    ["South Asia", 58],
    ["South America", 67],
    ["Africa", 63],
  ];

  return (
    <div className="stack tight">
      {rows.map(([name, value]) => (
        <div key={name}>
          <div className="row spread small-gap">
            <span className="small">{name}</span>
            <strong className="small">{value}</strong>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${value}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function WorldMap() {
  return (
    <svg viewBox="0 0 800 420" className="world-map" aria-label="world agricultural climate risk map">
      <defs>
        <linearGradient id="ocean" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dff6ff" />
          <stop offset="100%" stopColor="#f4fbff" />
        </linearGradient>
        <linearGradient id="hot1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffdd6d" />
          <stop offset="100%" stopColor="#ff8d5a" />
        </linearGradient>
        <linearGradient id="hot2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffa94d" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
        <linearGradient id="safe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#baf7c4" />
          <stop offset="100%" stopColor="#4ade80" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="800" height="420" rx="28" fill="url(#ocean)" />

      <path d="M96 130l38-20 37 6 20 22-8 26-33 15-30-5-17-24z" fill="url(#hot2)" opacity="0.9" />
      <path d="M182 192l36-21 25 8 13 30-14 37-27 8-23-15-16-24z" fill="url(#hot1)" opacity="0.9" />
      <path d="M310 102l51-19 65 9 34 26-14 44-58 24-59-8-26-34z" fill="url(#safe)" opacity="0.9" />
      <path d="M340 192l72-8 60 28 18 38-24 47-73 13-60-26-16-46z" fill="url(#hot1)" opacity="0.92" />
      <path d="M486 110l44-6 38 17 10 26-18 26-38 4-28-15-18-26z" fill="url(#hot2)" opacity="0.92" />
      <path d="M545 188l86-12 44 15 10 28-15 27-49 17-57-10-28-26z" fill="url(#hot2)" opacity="0.9" />
      <path d="M583 274l54-14 29 8 12 24-18 22-40 10-31-11-9-20z" fill="url(#hot1)" opacity="0.88" />
      <path d="M640 112l65-8 42 15 8 28-22 20-50 10-33-11-18-20z" fill="url(#safe)" opacity="0.95" />

      <circle cx="137" cy="149" r="7" fill="#fff" />
      <circle cx="518" cy="145" r="7" fill="#fff" />
      <circle cx="602" cy="224" r="7" fill="#fff" />
      <circle cx="695" cy="141" r="7" fill="#fff" />

      <path d="M137 149C248 125 390 120 518 145" fill="none" stroke="#1f7a52" strokeWidth="3" strokeDasharray="7 7" opacity="0.5" />
      <path d="M518 145C570 148 595 185 602 224" fill="none" stroke="#1f7a52" strokeWidth="3" strokeDasharray="7 7" opacity="0.5" />
      <path d="M518 145C590 120 656 118 695 141" fill="none" stroke="#1f7a52" strokeWidth="3" strokeDasharray="7 7" opacity="0.5" />

      <text x="54" y="40" className="map-label">Global climate pressure</text>
      <g transform="translate(536,345)">
        <rect width="196" height="40" rx="20" fill="#ffffff" opacity="0.9" />
        <circle cx="22" cy="20" r="8" fill="#ef4444" />
        <text x="37" y="25" className="map-legend">High risk</text>
        <circle cx="102" cy="20" r="8" fill="#ffb84d" />
        <text x="117" y="25" className="map-legend">Medium</text>
        <circle cx="160" cy="20" r="8" fill="#4ade80" />
        <text x="175" y="25" className="map-legend">Lower</text>
      </g>
    </svg>
  );
}

function RegionalMap() {
  return (
    <svg viewBox="0 0 800 430" className="regional-map" aria-label="regional agricultural opportunity map">
      <defs>
        <linearGradient id="bgMap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#edf7ff" />
          <stop offset="100%" stopColor="#f9fcff" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="800" height="430" rx="30" fill="url(#bgMap)" />
      <path d="M145 66l81 41 39 68-15 78-72 62-86 13-30-49 5-96 37-81z" fill="#ffd977" opacity="0.9" />
      <path d="M262 122l95-33 111 25 55 83-18 87-97 52-120-11-55-77 5-68z" fill="#8fe28f" opacity="0.95" />
      <path d="M506 132l93-18 70 36 24 82-31 76-87 34-86-42 7-76z" fill="#ff9e7d" opacity="0.92" />
      <path d="M355 283l100-18 81 38-18 69-102 22-78-34z" fill="#74d48a" opacity="0.96" />
      <path d="M83 335l103-17 75 31-8 39-102 18-61-25z" fill="#ffcc70" opacity="0.9" />
      <circle cx="418" cy="214" r="14" fill="#14532d" />
      <circle cx="418" cy="214" r="27" fill="none" stroke="#14532d" strokeWidth="4" opacity="0.25" />
      <text x="445" y="220" className="map-label">Santa Maria Valley</text>
      <text x="46" y="40" className="map-label">Regional suitability + opportunity map</text>
      <g transform="translate(550,337)">
        <rect width="205" height="56" rx="18" fill="#fff" opacity="0.95" />
        <text x="18" y="22" className="map-legend">Green = higher future fit</text>
        <text x="18" y="42" className="map-legend">Orange/Red = increasing pressure</text>
      </g>
    </svg>
  );
}
