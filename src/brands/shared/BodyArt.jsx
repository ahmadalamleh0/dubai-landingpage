// Drawn side-profile outline per body style: the stand-in until the client
// supplies body-style images (vehicles.js BODY_STYLES[].image). Front faces
// right. Not a real car, just the shape of the category.
const SHAPES = {
  coupe: { d: 'M8 72 L10 60 Q12 52 32 50 L80 44 L110 28 Q116 25 126 25 L152 26 Q162 27 174 36 L202 46 L224 50 Q232 52 232 62 L232 72 Z', wheels: [60, 186], r: 15 },
  sedan: { d: 'M8 72 L10 58 Q12 50 30 48 L70 44 L96 26 Q102 22 112 22 L150 22 Q160 22 168 28 L190 44 L222 48 Q232 50 232 60 L232 72 Z', wheels: [58, 186], r: 15 },
  hatchback: { d: 'M22 72 L22 56 Q24 48 40 46 L60 21 Q64 18 74 18 L124 18 Q134 18 142 26 L166 44 L206 48 Q216 50 216 60 L216 72 Z', wheels: [62, 176], r: 15 },
  suv: { d: 'M8 74 L8 52 Q10 44 26 42 L48 14 Q52 11 60 11 L156 11 Q166 11 172 18 L196 40 L222 44 Q232 46 232 56 L232 74 Z', wheels: [58, 186], r: 17 },
  pickup: { d: 'M8 74 L8 44 L98 44 L100 18 Q102 12 110 12 L150 12 Q160 12 166 20 L184 42 L222 46 Q232 48 232 58 L232 74 Z', wheels: [56, 188], r: 17 },
};

export default function BodyArt({ style, className }) {
  const shape = SHAPES[style] || SHAPES.sedan;
  return (
    <svg className={className} viewBox="0 0 240 96" aria-hidden="true" focusable="false">
      <path d={shape.d} fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      {shape.wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy={shape.d.startsWith('M8 74') ? 74 : 72} r={shape.r} fill="var(--bk-bg, #fff)" stroke="currentColor" strokeWidth="2.2" />
          <circle cx={x} cy={shape.d.startsWith('M8 74') ? 74 : 72} r={shape.r * 0.45} fill="currentColor" fillOpacity="0.35" />
        </g>
      ))}
    </svg>
  );
}
