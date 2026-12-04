
import Icon from './Icon'

const INPUT_CLASS =
  'w-full rounded bg-surface border border-outline-variant px-3 py-2.5 font-body text-body-md text-on-surface focus:border-muted-medical-blue focus:ring-2 focus:ring-primary-tint focus:outline-none'

// Pilihan kategori mengikuti encoding dataset Kaggle
const SELECTS = [
  {
    name: 'sex',
    label: 'Jenis Kelamin',
    options: [
      ['0', 'Perempuan'],
      ['1', 'Laki-laki'],
    ],
  },
  {
    name: 'cp',
    label: 'Jenis Nyeri Dada',
    options: [
      ['0', '0 - Nyeri dada khas (Typical Angina)'],
      ['1', '1 - Nyeri dada tidak khas (Atypical Angina)'],
      ['2', '2 - Nyeri dada bukan angina (Non-anginal Pain)'],
      ['3', '3 - Tanpa gejala angina (Asymptomatic)'],
    ],
  },
  {
    name: 'restecg',
    label: 'Hasil Elektrokardiografi (EKG)',
    options: [
      ['0', '0 - Normal'],
      ['1', '1 - Kelainan gelombang ST-T'],
      ['2', '2 - Hipertrofi ventrikel kiri'],
    ],
  },
  {
    name: 'exang',
    label: 'Angina saat Beraktivitas Fisik',
    options: [
      ['0', 'Tidak'],
      ['1', 'Ya'],
    ],
  },
  {
    name: 'slope',
    label: 'Kemiringan Segmen ST pada EKG',
    options: [
      ['0', '0 - Menanjak (Upsloping)'],
      ['1', '1 - Datar (Flat)'],
      ['2', '2 - Menurun (Downsloping)'],
    ],
  },
  {
    name: 'ca',
    label: 'Jumlah Pembuluh Darah Utama',
    options: [
      ['0', '0 pembuluh darah'],
      ['1', '1 pembuluh darah'],
      ['2', '2 pembuluh darah'],
      ['3', '3 pembuluh darah'],
    ],
  },
  {
    name: 'thal',
    label: 'Hasil Pemeriksaan Thalassemia (Thal)',
    options: [
      ['1', '1 - Normal'],
      ['2', '2 - Kelainan menetap (Fixed Defect)'],
      ['3', '3 - Kelainan yang dapat berubah (Reversible Defect)'],
    ],
  },
]

const NUMBERS = [
  {
    name: 'thalach',
    label: 'Denyut Jantung Maksimum',
    min: 60,
    max: 220,
    placeholder: 'Contoh: 142',
    hint: 'Jumlah denyut jantung maksimum (bpm)',
  },
  {
    name: 'trestbps',
    label: 'Tekanan Darah saat Istirahat',
    min: 80,
    max: 220,
    placeholder: 'Contoh: 138',
    hint: 'Tekanan darah sistolik saat istirahat (mmHg)',
  },
]

export default function PatientForm({
  values,
  onChange,
  onSubmit,
  onReset,
}) {
  const handleChange = (e) => {
    onChange(e.target.name, e.target.value)
  }

  return (
    <section aria-labelledby="section-input-title">
      <article className="bg-surface border border-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm">

        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm pb-gutter-md mb-gutter-lg border-b border-outline-variant">

          <div className="flex items-center gap-gutter-sm">
            <Icon
              name="clinical_notes"
              className="text-headline-lg text-muted-medical-blue"
            />

            <div>
              <h2
                id="section-input-title"
                className="font-headline text-headline-lg text-on-surface"
              >
                Input Data Pasien
              </h2>

              <p className="font-body text-body-md text-on-surface-muted">
                Masukkan 9 parameter klinis pasien sesuai pilihan yang tersedia.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center self-start sm:self-center px-2.5 py-1 rounded-full bg-very-light-blush-pink text-dusty-pastel-red-dark font-body text-label-sm">
            9 Fitur Klinis
          </span>
        </header>

        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-gutter-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">

            {/* Input kategori */}
            {SELECTS.map((f) => (
              <label
                key={f.name}
                className="flex flex-col gap-gutter-xs"
              >
                <span className="font-body text-label-lg text-on-surface">
                  {f.label}
                </span>

                <select
                  name={f.name}
                  value={values[f.name]}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                >
                  {f.options.map(([val, text]) => (
                    <option key={val} value={val}>
                      {text}
                    </option>
                  ))}
                </select>
              </label>
            ))}

            {/* Input numerik */}
            {NUMBERS.map((f) => (
              <label
                key={f.name}
                className="flex flex-col gap-gutter-xs"
              >
                <span className="font-body text-label-lg text-on-surface">
                  {f.label}
                </span>

                <input
                  name={f.name}
                  type="number"
                  min={f.min}
                  max={f.max}
                  value={values[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  required
                  className={`${INPUT_CLASS} font-mono text-mono-md tabular-nums placeholder:text-on-surface-muted`}
                />

                <span className="font-body text-body-md text-on-surface-muted">
                  {f.hint}
                </span>
              </label>
            ))}

          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-gutter-md pt-gutter-md border-t border-outline-variant">

            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface border border-outline-variant hover:bg-soft-pale-blue text-primary-dark transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2"
            >
              <Icon
                name="restart_alt"
                className="text-headline-md"
              />
              <span className="font-body text-label-lg">
                Reset
              </span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-muted-medical-blue-hover hover:bg-primary-dark text-on-primary shadow-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2"
            >
              <Icon
                name="analytics"
                className="text-headline-md"
              />
              <span className="font-body text-label-lg">
                Proses Prediksi
              </span>
            </button>

          </div>
        </form>
      </article>
    </section>
  )
}
