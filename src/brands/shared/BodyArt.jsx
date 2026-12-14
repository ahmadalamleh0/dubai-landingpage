// Drawn side-profile outline per body style: the stand-in until the client
// supplies body-style images (vehicles.js BODY_STYLES[].image). Front faces
// right. Not a real car, just the shape of the category.
//
// tone: 'clear' (outline, as bare paint) | 'colour' (brand accent, colour
//       PPF) | 'wrap' (second colour, vinyl wrap)
// tint: 'none' | 'front' (front side windows) | 'all' (every side window)
const SHAPES = {
  coupe: {
    d: 'M8 72 L10 60 Q12 52 32 50 L80 44 L110 28 Q116 25 126 25 L152 26 Q162 27 174 36 L202 46 L224 50 Q232 52 232 62 L232 72 Z',
    wheels: [60, 186], r: 15, cy: 72,
    rear: 'M88 44 L112 30 Q117 28 126 28 L134 28 L134 44 Z',
    front: 'M138 28 L151 29 Q160 30 169 37 L188 44 L138 44 Z',
  },
  sedan: {
    d: 'M8 72 L10 58 Q12 50 30 48 L70 44 L96 26 Q102 22 112 22 L150 22 Q160 22 168 28 L190 44 L222 48 Q232 50 232 60 L232 72 Z',
    wheels: [58, 186], r: 15, cy: 72,
    rear: 'M78 44 L99 28 Q104 25 112 25 L128 25 L128 44 Z',
    front: 'M132 25 L149 25 Q157 25 164 30 L182 44 L132 44 Z',
  },
  hatchback: {
    d: 'M22 72 L22 56 Q24 48 40 46 L60 21 Q64 18 74 18 L124 18 Q134 18 142 26 L166 44 L206 48 Q216 50 216 60 L216 72 Z',
    wheels: [62, 176], r: 15, cy: 72,
    rear: 'M48 44 L63 24 Q66 21 74 21 L100 21 L100 44 Z',
    front: 'M104 21 L123 21 Q132 21 139 28 L158 44 L104 44 Z',
  },
  suv: {
    d: 'M8 74 L8 52 Q10 44 26 42 L48 14 Q52 11 60 11 L156 11 Q166 11 172 18 L196 40 L222 44 Q232 46 232 56 L232 74 Z',
    wheels: [58, 186], r: 17, cy: 74,
    rear: 'M34 40 L52 17 Q55 14 61 14 L110 14 L110 40 Z',
    front: 'M114 14 L155 14 Q163 14 168 20 L188 40 L114 40 Z',
  },
  pickup: {
    d: 'M8 74 L8 44 L98 44 L100 18 Q102 12 110 12 L150 12 Q160 12 166 20 L184 42 L222 46 Q232 48 232 58 L232 74 Z',
    wheels: [56, 188], r: 17, cy: 74,
    rear: 'M104 40 L105 18 Q107 15 112 15 L128 15 L128 40 Z',
    front: 'M132 15 L149 15 Q157 15 162 21 L178 40 L132 40 Z',
  },
};

const BODY_FILL = {
  clear: { fill: 'currentColor', opacity: 0.12 },
  colour: { fill: 'var(--bk-accent)', opacity: 0.92 },
  wrap: { fill: 'var(--bk-wrap-art, #2f5bd3)', opacity: 0.92 },
};

export default function BodyArt({ style, className, tone = 'clear', tint = 'none' }) {
  const shape = SHAPES[style] || SHAPES.sedan;
  const body = BODY_FILL[tone] || BODY_FILL.clear;
  const glass = (on) => ({ fill: on ? '#0d0d0d' : 'var(--bk-bg, #fff)', fillOpacity: on ? 0.88 : 0.75 });
  return (
    <svg className={className} viewBox="0 0 240 96" aria-hidden="true" focusable="false">
      <path d={shape.d} fill={body.fill} fillOpacity={body.opacity} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d={shape.rear} {...glass(tint === 'all')} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d={shape.front} {...glass(tint === 'all' || tint === 'front')} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      {shape.wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy={shape.cy} r={shape.r} fill="var(--bk-bg, #fff)" stroke="currentColor" strokeWidth="2.2" />
          <circle cx={x} cy={shape.cy} r={shape.r * 0.45} fill="currentColor" fillOpacity="0.35" />
        </g>
      ))}
    </svg>
  );
}
