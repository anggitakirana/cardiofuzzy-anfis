import Accordion from './Accordion'

const X0 = 56
const X1 = 575
const Y_TOP = 35
const Y_BOTTOM = 195
const CURVE_COLORS = ['#527FA8', '#6F91B2', '#8AA6C0', '#A3B7CC', '#7398B9', '#D98282']

function gaussian(value, center, sigma) {
  return Math.exp(-((value - center) ** 2) / (2 * sigma ** 2))
}

function buildPath(center, sigma) {
  const segments = []
  for (let i = 0; i <= 100; i += 1) {
    const x = i / 100
    const membership = gaussian(x, center, sigma)
    const px = X0 + x * (X1 - X0)
    const py = Y_BOTTOM - membership * (Y_BOTTOM - Y_TOP)
    segments.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`)
  }
  return segments.join(' ')
}

export default function GaussianSection({ result }) {
  const { gaussianCurves, normX, gaussianMu, dominantCluster } = result
  const markerX = X0 + normX * (X1 - X0)
  const markerY = Y_BOTTOM - gaussianMu * (Y_BOTTOM - Y_TOP)

  return (
    <Accordion
      id="section-gaussian-title"
      icon="show_chart"
      title="Fungsi Keanggotaan Gaussian"
      subtitle="Enam fungsi Gaussian aktual untuk fitur denyut jantung maksimum (thalach)"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
        <div className="lg:col-span-2 bg-surface-card border border-outline-variant rounded-md p-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-sm">
            <span className="font-body text-label-lg text-on-surface">
              μ(x) = exp(−(x − c)² / 2σ²)
            </span>
            <span className="font-body text-label-sm text-on-surface-muted">
              Garis merah: Rule {dominantCluster} (dominan)
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 240" className="w-full h-auto min-w-[420px]" role="img" aria-label="Enam kurva fungsi keanggotaan Gaussian untuk thalach">
              <line x1={X0} y1="20" x2={X0} y2={Y_BOTTOM} stroke="#8292AA" strokeWidth="1.5" />
              <line x1={X0} y1={Y_BOTTOM} x2={X1} y2={Y_BOTTOM} stroke="#8292AA" strokeWidth="1.5" />
              <line x1={X0} y1={Y_TOP} x2={X1} y2={Y_TOP} stroke="#EAF3FA" strokeWidth="1" strokeDasharray="4 4" />
              <line x1={X0} y1="115" x2={X1} y2="115" stroke="#EAF3FA" strokeWidth="1" strokeDasharray="4 4" />

              {[['1.0', 39], ['0.5', 119], ['0.0', 199]].map(([label, y]) => (
                <text key={label} x="48" y={y} textAnchor="end" fill="#505F76" fontSize="11" fontFamily="Spline Sans Mono, monospace">
                  {label}
                </text>
              ))}
              {[['0.0', X0], ['0.5', (X0 + X1) / 2], ['1.0', X1]].map(([label, x]) => (
                <text key={label} x={x} y="212" textAnchor="middle" fill="#505F76" fontSize="11" fontFamily="Spline Sans Mono, monospace">
                  {label}
                </text>
              ))}

              <text x="315" y="232" textAnchor="middle" fill="#505F76" fontSize="11" fontFamily="Lato, sans-serif">
                Nilai thalach ternormalisasi (x)
              </text>
              <text x="16" y="110" textAnchor="middle" fill="#505F76" fontSize="11" fontFamily="Lato, sans-serif" transform="rotate(-90 16 110)">
                Derajat keanggotaan μ(x)
              </text>

              {gaussianCurves.map((curve, index) => (
                <path
                  key={curve.rule}
                  d={buildPath(curve.center, curve.sigma)}
                  fill="none"
                  stroke={CURVE_COLORS[index % CURVE_COLORS.length]}
                  strokeWidth={curve.dominant ? 3 : 1.8}
                  opacity={curve.dominant ? 1 : 0.72}
                />
              ))}

              <line x1={markerX} y1="25" x2={markerX} y2={Y_BOTTOM} stroke="#336289" strokeWidth="1.5" strokeDasharray="4 3" />
              <circle cx={markerX} cy={markerY} r="5" fill="#D98282" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x={Math.min(markerX + 8, 470)} y="28" fill="#164A70" fontSize="11" fontWeight="700" fontFamily="Spline Sans Mono, monospace">
                x = {normX.toFixed(3)} (μ = {gaussianMu.toFixed(3)})
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-xs mt-gutter-sm">
            {gaussianCurves.map((curve, index) => (
              <span key={curve.rule} className="inline-flex items-center gap-1.5 font-body text-label-sm text-on-surface">
                <span className="inline-block w-3 h-0.5" style={{ backgroundColor: CURVE_COLORS[index % CURVE_COLORS.length] }} />
                Rule {curve.rule}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <div className="bg-soft-pale-blue border border-primary-tint rounded-md p-gutter-md">
            <span className="font-body text-label-sm text-primary-dark block mb-gutter-xs">
              Parameter Gaussian fitur thalach
            </span>
            <div className="flex flex-col gap-gutter-xs mt-gutter-sm">
              {gaussianCurves.map((curve) => (
                <div key={curve.rule} className={`flex items-center justify-between gap-2 bg-surface rounded px-3 py-2 border ${curve.dominant ? 'border-dusty-pastel-red' : 'border-outline-variant'}`}>
                  <span className="font-body text-body-md text-on-surface">Rule {curve.rule}</span>
                  <span className="font-mono text-label-sm tabular-nums text-primary-dark">
                    c={curve.center.toFixed(3)} · σ={curve.sigma.toFixed(3)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-very-light-blush-pink border border-dusty-pastel-red rounded-md p-gutter-md">
            <span className="font-body text-label-sm text-dusty-pastel-red-dark block mb-gutter-xs">
              Keanggotaan pada input pasien
            </span>
            <span className="font-mono text-headline-lg text-dusty-pastel-red-dark tabular-nums">
              μ({normX.toFixed(3)}) = {gaussianMu.toFixed(4)}
            </span>
            <p className="font-body text-body-md text-on-surface mt-gutter-xs">
              Nilai ini adalah membership Gaussian fitur thalach pada Rule {dominantCluster}, bukan normalized firing strength seluruh aturan.
            </p>
          </div>
        </div>
      </div>

      <p className="font-body text-body-md text-on-surface">
        Grafik memperlihatkan satu dimensi fitur, yaitu thalach. Dalam model, setiap aturan memiliki fungsi Gaussian
        untuk masing-masing dari sembilan fitur input.
      </p>
    </Accordion>
  )
}
