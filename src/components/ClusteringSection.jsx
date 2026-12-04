import Accordion from './Accordion'

function Stat({ label, value, valueClass = 'text-primary-dark' }) {
  return (
    <div className="bg-surface border border-outline-variant rounded-md p-gutter-md">
      <span className="font-body text-label-sm text-on-surface-muted block mb-gutter-xs">{label}</span>
      <span className={`font-mono text-headline-lg tabular-nums ${valueClass}`}>{value}</span>
    </div>
  )
}

export default function ClusteringSection({ result }) {
  const { dominantCluster, dominantFiring, clusterProjection } = result
  const { points, patient, xFeature, yFeature } = clusterProjection

  return (
    <Accordion
      id="section-clustering-title"
      tone="blue"
      icon="scatter_plot"
      title="Hasil Subtractive Clustering"
      subtitle="Enam pusat cluster hasil training dan posisi input pasien"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <Stat label="Jumlah Cluster" value={`${points.length} Cluster`} />
        <Stat label="Aturan Dominan" value={`Rule ${dominantCluster}`} />
        <Stat
          label="Normalized Firing Strength"
          value={dominantFiring.toFixed(4)}
          valueClass="text-dusty-pastel-red-dark"
        />
      </div>

      <div className="bg-surface border border-outline-variant rounded-md p-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-xs mb-gutter-sm">
          <h3 className="font-headline text-headline-md text-on-surface text-balance">
            Proyeksi Pusat Cluster (C1–C6)
          </h3>
          <span className="font-body text-label-sm text-on-surface-muted">
            Biru: pusat cluster • Merah: input pasien
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 640 210"
            className="w-full h-auto min-w-[440px]"
            role="img"
            aria-label="Proyeksi pusat cluster ANFIS pada fitur thalach dan trestbps"
          >
            <line x1="56" y1="20" x2="56" y2="170" stroke="#DEE3EB" strokeWidth="1.5" />
            <line x1="56" y1="170" x2="610" y2="170" stroke="#DEE3EB" strokeWidth="1.5" />
            <line x1="56" y1="95" x2="610" y2="95" stroke="#EAF3FA" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="56" y1="45" x2="610" y2="45" stroke="#EAF3FA" strokeWidth="1" strokeDasharray="4 4" />

            <text x="333" y="198" textAnchor="middle" fill="#505F76" fontSize="11" fontFamily="Lato, sans-serif">
              {xFeature} (normalisasi)
            </text>
            <text
              x="18" y="95" textAnchor="middle" fill="#505F76" fontSize="11"
              fontFamily="Lato, sans-serif" transform="rotate(-90 18 95)"
            >
              {yFeature} (normalisasi)
            </text>

            {points.map((point) => {
              const active = point.id === dominantCluster
              return (
                <g key={point.id}>
                  {active && (
                    <circle
                      cx={point.x} cy={point.y} r="21" fill="none"
                      stroke="#527FA8" strokeWidth="1.5" strokeDasharray="3 3"
                    />
                  )}
                  <circle
                    cx={point.x} cy={point.y} r={active ? 10 : 8}
                    fill={active ? '#336289' : '#527FA8'}
                    opacity={active ? 1 : 0.82}
                  />
                  <text
                    x={point.x} y={point.y - 14} textAnchor="middle"
                    fill="#164A70" fontSize="11" fontWeight="700"
                    fontFamily="Spline Sans Mono, monospace"
                  >
                    C{point.id}
                  </text>
                </g>
              )
            })}

            <circle cx={patient.x} cy={patient.y} r="7" fill="#D98282" stroke="#FFFFFF" strokeWidth="2" />
            <text
              x={Math.min(patient.x + 8, 570)} y={patient.y + 22}
              textAnchor="middle" fill="#924849" fontSize="11"
              fontWeight="700" fontFamily="Lato, sans-serif"
            >
              Pasien
            </text>
          </svg>
        </div>
      </div>

      <p className="font-body text-body-md text-on-surface max-w-prose text-pretty">
        Rule {dominantCluster} memiliki normalized firing strength tertinggi sebesar {dominantFiring.toFixed(4)}.
        Visualisasi menampilkan proyeksi dua fitur ({xFeature} dan {yFeature}); penentuan aturan dominan tetap
        dihitung menggunakan seluruh sembilan fitur input.
      </p>
    </Accordion>
  )
}
