import { useState } from 'react'
import { DEFAULT_VALUES, predictAnfis } from './utils/predict'

import Header from './components/Header'
import FlowSteps from './components/FlowSteps'
import PatientForm from './components/PatientForm'
import StatusBanner from './components/StatusBanner'
import ClusteringSection from './components/ClusteringSection'
import GaussianSection from './components/GaussianSection'
import AnfisSection from './components/AnfisSection'
import DecisionCard from './components/DecisionCard'
import Footer from './components/Footer'

export default function App() {
  const [values, setValues] = useState(DEFAULT_VALUES)
  const [result, setResult] = useState(() => predictAnfis(DEFAULT_VALUES))
  const [hasPredicted, setHasPredicted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    try {
      const prediction = predictAnfis(values)
      setResult(prediction)
      setHasPredicted(true)
      setError('')
      document.getElementById('section-decision-title')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    } catch (predictionError) {
      setError(predictionError.message || 'Terjadi kesalahan saat menghitung prediksi.')
    }
  }

  const handleReset = () => {
    setValues(DEFAULT_VALUES)
    setResult(predictAnfis(DEFAULT_VALUES))
    setHasPredicted(false)
    setError('')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <FlowSteps />
        <PatientForm
          values={values}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        {error && (
          <div role="alert" className="bg-very-light-blush-pink border border-dusty-pastel-red rounded-md p-gutter-md text-dusty-pastel-red-dark">
            {error}
          </div>
        )}

        {result.inputRangeWarnings?.length > 0 && (
          <div className="bg-very-light-blush-pink border border-dusty-pastel-red rounded-md p-gutter-md">
            <strong className="text-dusty-pastel-red-dark">Peringatan rentang input</strong>
            <ul className="list-disc pl-5 mt-1 text-body-md text-on-surface">
              {result.inputRangeWarnings.map((warning) => <li key={warning}>{warning}</li>)}
            </ul>
          </div>
        )}

        <StatusBanner hasPredicted={hasPredicted} />
        <ClusteringSection result={result} />
        <GaussianSection result={result} />
        <AnfisSection result={result} />
        <DecisionCard result={result} />
      </main>

      <Footer />
    </div>
  )
}
