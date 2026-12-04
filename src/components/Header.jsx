import Icon from './Icon'

export default function Header() {
  return (
    <header className="bg-surface border-b border-outline-variant">
      <div className="max-w-5xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div className="w-11 h-11 rounded-md bg-very-light-blush-pink border border-dusty-pastel-red flex items-center justify-center shrink-0">
            <Icon name="cardiology" filled className="text-headline-lg text-dusty-pastel-red-dark" />
          </div>
          <div>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              CardioFuzzy
            </h1>
            <p className="font-body text-body-md text-on-surface-muted">
              Klasifikasi Penyakit Jantung Berbasis Subtractive Clustering &amp; ANFIS
            </p>
          </div>
        </div>

      </div>
    </header>
  )
}
