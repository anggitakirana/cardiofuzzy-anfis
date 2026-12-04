import Icon from './Icon'

export default function StatusBanner({ hasPredicted }) {
  return (
    <div className="bg-soft-pale-blue border border-primary-tint rounded-md px-gutter-md py-3 flex items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-sm">
        <Icon name="info" className="text-headline-md text-primary-dark" />
        <p className="font-body text-body-md text-on-surface">
          {hasPredicted ? (
            <>
              <strong>Inferensi ANFIS berhasil dihitung.</strong> Hasil menggunakan parameter model lokal dari
              <code className="mx-1">anfis_model.json</code> berdasarkan 9 fitur input.
            </>
          ) : (
            <>
              <strong>Model ANFIS lokal siap digunakan.</strong> Isi 9 parameter klinis, lalu pilih Proses Prediksi
              untuk menghitung output dari parameter model.
            </>
          )}
        </p>
      </div>
      <span className="hidden sm:inline-flex shrink-0 px-2.5 py-1 rounded-full bg-surface border border-primary-tint font-body text-label-sm text-primary-dark">
        Model Lokal
      </span>
    </div>
  )
}
