// Hero artifact: a property operating plan drawn as a real floor plan — poché walls, door swings, windows, a
// stair, column grid bubbles, a north arrow and a scale bar without figures. Room names are the artifact's
// DATA / ASSET / OPS. Decorative only: no real building, size or value is shown.
export function FloorPlan() {
  return (
    <div className="artifact artifact-architectural fp-art" aria-hidden="true">
      <svg viewBox="0 0 480 380" focusable="false">
        {/* column grid */}
        {[60, 250, 440].map((x, i) => (
          <g key={x}><line x1={x} y1="30" x2={x} y2="350" className="fp-grid" /><circle cx={x} cy="18" r="11" className="fp-bubble" /><text x={x} y="22" textAnchor="middle" className="fp-bubble-t">{'ABC'[i]}</text></g>
        ))}
        {/* ASSET room tint */}
        <rect x="250" y="50" width="190" height="270" className="fp-tint" />
        {/* outer walls (poché), with gaps for the entry door and windows */}
        <path className="fp-wall" d="M56 46 H128 V54 H64 V196 H56 Z" />
        <path className="fp-wall" d="M188 46 H330 V54 H188 Z" />
        <path className="fp-wall" d="M390 46 H444 V324 H354 V316 H436 V54 H390 Z" />
        <path className="fp-wall" d="M56 246 H64 V316 H294 V324 H56 Z" />
        {/* interior partitions */}
        <path className="fp-part" d="M246 54 H254 V140 H246 Z M246 190 H254 V316 H246 Z" />
        <path className="fp-part" d="M64 196 H150 V203 H64 Z M196 196 H246 V203 H196 Z" />
        {/* windows */}
        <g className="fp-win"><rect x="128" y="46" width="60" height="8" /><line x1="128" y1="50" x2="188" y2="50" /></g>
        <g className="fp-win"><rect x="330" y="46" width="60" height="8" /><line x1="330" y1="50" x2="390" y2="50" /></g>
        <g className="fp-win"><rect x="56" y="196" width="8" height="50" /><line x1="60" y1="196" x2="60" y2="246" /></g>
        {/* door swings */}
        <path className="fp-door" d="M294 320 V280 M294 280 A40 40 0 0 1 334 320" />
        <path className="fp-door" d="M254 140 H294 M294 140 A40 40 0 0 1 254 180" />
        <path className="fp-door" d="M150 200 V164 M150 164 A36 36 0 0 1 186 200" />
        {/* stair in OPS */}
        <g className="fp-stair">{Array.from({ length: 8 }, (_, i) => <line key={i} x1={84 + i * 14} y1="250" x2={84 + i * 14} y2="300" />)}<rect x="84" y="250" width="98" height="50" /><path d="M90 275 H176 M168 269 L176 275 L168 281" /></g>
        {/* table + chairs in DATA, island in ASSET */}
        <rect x="110" y="96" width="90" height="46" rx="4" className="fp-furn" />
        {[122, 155, 188].map((x) => <circle key={x} cx={x} cy="86" r="6" className="fp-furn" />)}
        {[122, 155, 188].map((x) => <circle key={`b${x}`} cx={x} cy="152" r="6" className="fp-furn" />)}
        <rect x="300" y="210" width="96" height="40" rx="20" className="fp-furn" />
        {/* room labels */}
        <text x="96" y="182" textAnchor="middle" className="fp-room">DATA</text>
        <text x="345" y="110" textAnchor="middle" className="fp-room fp-room-key">ASSET</text>
        <text x="210" y="290" textAnchor="middle" className="fp-room">OPS</text>
        {/* section mark */}
        <g className="fp-section"><line x1="30" y1="120" x2="470" y2="120" /><circle cx="22" cy="120" r="9" /><text x="22" y="124" textAnchor="middle">A</text></g>
        {/* north arrow + scale bar */}
        <g transform="translate(430 350)"><circle r="12" className="fp-bubble" /><path d="M0 -10 L6 6 L0 2 L-6 6 Z" className="fp-north" /></g>
        <g className="fp-scale"><rect x="60" y="346" width="24" height="6" className="fp-scale-on" /><rect x="84" y="346" width="24" height="6" /><rect x="108" y="346" width="48" height="6" className="fp-scale-on" /></g>
        <text x="250" y="373" textAnchor="middle" className="fp-title">PROPERTY OPERATING PLAN</text>
      </svg>
    </div>
  );
}
