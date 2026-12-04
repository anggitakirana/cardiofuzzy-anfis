import Icon from './Icon'

export default function DecisionCard({ result }) {
  const { score, isClass1, threshold, outputOutsideUnitInterval } = result
  const thresholdLabel = threshold.toFixed(2)

  const theme = isClass1
    ? {
        card: 'bg-very-light-blush-pink border-dusty-pastel-red',
        icon: 'text-dusty-pastel-red-dark',
        badge: 'border-dusty-pastel-red text-dusty-pastel-red-dark',
        text: 'text-dusty-pastel-red-dark',
        label: 'Kelas 1 (Terindikasi penyakit jantung)',
        compare: 'lebih besar atau sama dengan',
      }
    : {
        card: 'bg-soft-pale-blue border-muted-medical-blue',
        icon: 'text-primary-dark',
        badge: 'border-muted-medical-blue text-primary-dark',
        text: 'text-primary-dark',
        label: 'Kelas 0 (Tidak terindikasi penyakit jantung)',
        compare: 'lebih kecil dari',
      }

  return (
    <section aria-labelledby="section-decision-title">
      <article className={`border rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm ${theme.card}`}>
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm mb-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <Icon name="favorite" filled className={`text-headline-lg ${theme.icon}`} />
            <h2 id="section-decision-title" className="font-headline text-headline-lg text-on-surface">
              Keputusan Akhir
            </h2>
          </div>
          <span className={`inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full bg-surface border font-body text-label-sm ${theme.badge}`}>
            Ambang Batas Klasifikasi: {thresholdLabel}
          </span>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <div className="bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col justify-center">
            <span className="font-body text-label-sm text-on-surface-muted block mb-gutter-xs">
              Output ANFIS (Sugeno)
            </span>
            <span className={`font-mono text-display-lg-mobile md:text-display-lg tabular-nums ${theme.text}`}>
              {score.toFixed(4)}
            </span>
          </div>

          <div className="md:col-span-2 bg-surface border border-outline-variant rounded-md p-gutter-md flex flex-col justify-center gap-gutter-xs">
            <span className="font-body text-label-sm text-on-surface-muted">Hasil Klasifikasi Model</span>
            <p className={`font-headline text-headline-lg ${theme.text}`}>{theme.label}</p>
            <p className="font-body text-body-md text-on-surface text-pretty">
              Output ANFIS ({score.toFixed(4)}) {theme.compare} ambang batas {thresholdLabel}, sehingga model
              menghasilkan {theme.label}.
            </p>
          </div>
        </div>

        {outputOutsideUnitInterval && (
          <div className="mt-gutter-md bg-surface border border-dusty-pastel-red rounded-md p-gutter-md">
            <p className="font-body text-label-lg text-dusty-pastel-red-dark">
              Catatan interpretasi output
            </p>
            <p className="font-body text-body-md text-on-surface mt-gutter-xs">
              Nilai output berada di luar rentang 0–1. Hal ini dapat terjadi pada konsekuen linear Sugeno orde pertama.
              Karena itu, angka ini merupakan skor keluaran model, bukan probabilitas terkalibrasi. Nilai tidak dipotong
              secara otomatis; klasifikasi mengikuti ambang batas yang tersimpan pada model.
            </p>
          </div>
        )}

        <div className={`mt-gutter-lg pt-gutter-md border-t flex flex-col gap-gutter-sm ${isClass1 ? 'border-dusty-pastel-red' : 'border-muted-medical-blue'}`}>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="inline-flex items-center gap-1.5 font-body text-body-md text-on-surface">
              <span className="w-3 h-3 rounded-full bg-dusty-pastel-red inline-block" />
              Output ≥ {thresholdLabel}: Kelas 1 (Terindikasi penyakit jantung)
            </span>
            <span className="inline-flex items-center gap-1.5 font-body text-body-md text-on-surface">
              <span className="w-3 h-3 rounded-full bg-muted-medical-blue inline-block" />
              Output &lt; {thresholdLabel}: Kelas 0 (Tidak terindikasi penyakit jantung)
            </span>
          </div>
          <p className="font-body text-label-lg text-on-surface">
            Aplikasi ini merupakan prototipe akademik dan bukan pengganti diagnosis medis oleh tenaga kesehatan.
          </p>
        </div>
      </article>
    </section>
  )
}
