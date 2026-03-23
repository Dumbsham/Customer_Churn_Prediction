import { useEffect, useState } from "react"

const RISK_COLORS = {
  High: { bar: "bg-red-500", text: "text-red-400", border: "border-red-500/30" },
  Medium: { bar: "bg-yellow-500", text: "text-yellow-400", border: "border-yellow-500/30" },
  Low: { bar: "bg-emerald-500", text: "text-emerald-400", border: "border-emerald-500/30" },
}

export default function ResultCard({ result }) {
  const [animatedProb, setAnimatedProb] = useState(0)
  const colors = RISK_COLORS[result.risk_level]

  // Animate the probability bar on mount
  useEffect(() => {
    setAnimatedProb(0)
    const timeout = setTimeout(() => {
      setAnimatedProb(result.churn_probability)
    }, 100)
    return () => clearTimeout(timeout)
  }, [result])

  return (
    <div className={`bg-white/5 border ${colors.border} rounded-2xl p-6 space-y-5 animate-fade-in`}>

      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Prediction</p>
          <p className="text-2xl font-bold">
            {result.prediction === "Churn" ? "⚠️ Will Churn" : "✅ Will Stay"}
          </p>
        </div>
        <div className={`text-right`}>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Risk Level</p>
          <span className={`text-xl font-bold ${colors.text}`}>
            {result.risk_level}
          </span>
        </div>
      </div>

      {/* Churn probability bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-white/40">Churn Probability</span>
          <span className={`font-bold ${colors.text}`}>{result.churn_probability}%</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-3">
          <div
            className={`${colors.bar} h-3 rounded-full transition-all duration-700 ease-out`}
            style={{ width: `${animatedProb}%` }}
          />
        </div>
      </div>

      {/* Stay vs Churn split */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <p className="text-emerald-400 text-2xl font-bold">{result.stay_probability}%</p>
          <p className="text-white/40 text-xs mt-1">Stay Probability</p>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center">
          <p className="text-red-400 text-2xl font-bold">{result.churn_probability}%</p>
          <p className="text-white/40 text-xs mt-1">Churn Probability</p>
        </div>
      </div>
    </div>
  )
}