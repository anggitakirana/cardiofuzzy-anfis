const STEPS = [
  'Input Data Pasien',
  'Subtractive Clustering',
  'Fungsi Gaussian',
  'Inferensi ANFIS',
  'Keputusan Akhir',
]

export default function FlowSteps() {
  return (
    <section
      aria-label="Alur Proses Soft Computing"
      className="bg-soft-pale-blue border border-primary-tint rounded-lg p-gutter-md md:p-gutter-lg"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-xs mb-gutter-md">
        <h2 className="font-headline text-headline-md text-primary-dark">Alur Proses Soft Computing</h2>
        <span className="font-body text-label-sm text-on-surface-muted">5 Tahap Klasifikasi ANFIS</span>
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-5 gap-gutter-sm">
        {STEPS.map((label, i) => {
          const last = i === STEPS.length - 1
          return (
            <li
              key={label}
              className={`bg-surface border rounded p-3 flex sm:flex-col items-center sm:text-center gap-gutter-xs ${
                last ? 'border-dusty-pastel-red' : 'border-outline-variant'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-on-primary font-mono text-label-sm flex items-center justify-center shrink-0 ${
                  last ? 'bg-dusty-pastel-red-dark' : 'bg-muted-medical-blue-hover'
                }`}
              >
                {i + 1}
              </span>
              <span className="font-body text-label-sm text-on-surface">{label}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
