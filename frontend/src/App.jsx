import { useState } from "react"
import Header from "./components/Header"
import CustomerForm from "./components/CustomerForm"
import ResultCard from "./components/ResultCard"

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handlePredict = async (formData) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError("Could not connect to the server.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white p-6 md:p-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <Header />
        <CustomerForm onPredict={handlePredict} loading={loading} />
        {error && (
          <p className="text-red-400 text-center animate-pulse">{error}</p>
        )}
        {result && <ResultCard result={result} />}
      </div>
    </div>
  )
}