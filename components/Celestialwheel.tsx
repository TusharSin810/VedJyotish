export default function CelestialWheel() {
  const zodiacSymbols = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];

  const romanNumerals = [
    { label: "XII", x: 0, y: -131, major: true },
    { label: "VI", x: 0, y: 143, major: true },
    { label: "IX", x: -134, y: 5, major: true },
    { label: "III", x: 137, y: 5, major: true },
    { label: "II", x: 70, y: -116 },
    { label: "I", x: 116, y: -70 },
    { label: "IV", x: 116, y: 78 },
    { label: "V", x: 70, y: 124 },
    { label: "VII", x: -70, y: 124 },
    { label: "VIII", x: -116, y: 78 },
    { label: "X", x: -116, y: -70 },
    { label: "XI", x: -70, y: -116 },
  ];

  const centerAbsolute =
    "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none";

  const glow1 = {
    width: 260,
    height: 260,
    zIndex: 1,
    background:
      "radial-gradient(ellipse, rgba(245,158,11,.55) 0%, rgba(217,119,6,.2) 40%, transparent 70%)",
    animation: "glowPulse 2.8s ease-in-out infinite",
  };

  const glow2 = {
    width: 200,
    height: 200,
    zIndex: 1,
    background:
      "radial-gradient(ellipse, rgba(251,191,36,.7) 0%, rgba(245,158,11,.35) 45%, transparent 70%)",
    animation: "glowPulse 2s ease-in-out infinite .6s",
  };

  return (
    <div className="relative w-[310px] h-[310px] mx-auto" style={{ flexShrink: 0 }}>

      <div className={centerAbsolute} style={glow1} />
      <div className={centerAbsolute} style={glow2} />

      <div className="absolute inset-0" style={{ zIndex: 2, animation: "rotateSlow 80s linear infinite" }}>
        <svg viewBox="0 0 310 310" width="310" height="310">

          <circle cx="155" cy="155" r="148" fill="none" stroke="#B45309" strokeWidth="2.5" strokeOpacity=".5" />
          <circle cx="155" cy="155" r="143" fill="none" stroke="#F59E0B" strokeWidth="1" strokeOpacity=".35" />
          <circle cx="155" cy="155" r="136" fill="none" stroke="#D97706" strokeWidth=".6" strokeOpacity=".25" />

          <g transform="translate(155,155)">

            {romanNumerals.map(({ label, x, y, major }) => (
              <text
                key={label}
                x={x}
                y={y}
                textAnchor="middle"
                fill={major ? "#78350F" : "#92400E"}
                fontSize={major ? 10 : 8}
                fontFamily="Georgia, serif"
                fontWeight={major ? "700" : "400"}
                opacity={major ? 0.9 : 0.7}
              >
                {label}
              </text>
            ))}

            {Array.from({ length: 12 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 30})`}>
                <line x1="0" y1="-148" x2="0" y2="-134" stroke="#B45309" strokeWidth="1.5" opacity=".7" />
                <circle cx="0" cy="-148" r="3" fill="#F59E0B" opacity=".9" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="absolute" style={{ inset: 28, zIndex: 3, animation: "rotateReverse 50s linear infinite" }}>
        <svg viewBox="0 0 254 254" width="254" height="254">

          <circle cx="127" cy="127" r="120" fill="none" stroke="#D97706" strokeWidth="2" strokeOpacity=".6" />
          <circle cx="127" cy="127" r="114" fill="none" stroke="#F59E0B" strokeWidth=".8" strokeOpacity=".3" />

          <g transform="translate(127,127)">
            {zodiacSymbols.map((sym, i) => (
              <g key={sym} transform={`rotate(${i * 30})`}>
                <text
                  x="0"
                  y="-108"
                  textAnchor="middle"
                  fill="#B45309"
                  fontSize="11"
                  fontFamily="serif"
                  opacity=".9"
                >
                  {sym}
                </text>

                <line
                  x1="0"
                  y1="-120"
                  x2="0"
                  y2="-108"
                  stroke="#D97706"
                  strokeWidth="1"
                  opacity=".5"
                  transform="rotate(15)"
                />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="absolute" style={{ inset: 72, zIndex: 4, animation: "rotateSlow 20s linear infinite" }}>
        <svg viewBox="0 0 166 166" width="166" height="166">

          <circle cx="83" cy="83" r="78" fill="rgba(253,246,227,0.85)" stroke="#D97706" strokeWidth="2" strokeOpacity=".7" />
          <circle cx="83" cy="83" r="72" fill="none" stroke="#F59E0B" strokeWidth="1" strokeOpacity=".4" />
          <circle cx="83" cy="83" r="66" fill="none" stroke="#B45309" strokeWidth=".5" strokeOpacity=".3" />

          <g transform="translate(83,83)">
            <line x1="-58" y1="0" x2="58" y2="0" stroke="#B45309" strokeWidth=".8" opacity=".25" />
            <line x1="0" y1="-58" x2="0" y2="58" stroke="#B45309" strokeWidth=".8" opacity=".25" />
            <line x1="-41" y1="-41" x2="41" y2="41" stroke="#B45309" strokeWidth=".5" opacity=".18" />
            <line x1="41" y1="-41" x2="-41" y2="41" stroke="#B45309" strokeWidth=".5" opacity=".18" />

            <circle r="40" fill="none" stroke="#D97706" strokeWidth=".6" strokeOpacity=".3" strokeDasharray="4 3" />

            <polygon
              points="0,-26 6,-8 24,-8 10,3 15,22 0,12 -15,22 -10,3 -24,-8 -6,-8"
              fill="#D97706"
              opacity=".9"
            />
            <polygon
              points="0,-26 6,-8 24,-8 10,3 15,22 0,12 -15,22 -10,3 -24,-8 -6,-8"
              fill="none"
              stroke="#78350F"
              strokeWidth=".8"
              opacity=".5"
            />

            <circle r="5.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
            <circle r="2.5" fill="#78350F" />

            {[[0,-40],[40,0],[0,40],[-40,0]].map(([cx,cy],i) => (
              <circle key={i} cx={cx} cy={cy} r="3.5" fill="#F59E0B" stroke="#D97706" strokeWidth=".8" />
            ))}

            {[[28,-28],[28,28],[-28,28],[-28,-28]].map(([cx,cy],i) => (
              <circle key={i} cx={cx} cy={cy} r="2.5" fill="#D97706" opacity=".7" />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}