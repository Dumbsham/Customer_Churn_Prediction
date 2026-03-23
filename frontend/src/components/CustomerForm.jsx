import { useState } from "react"

const dropdowns = [
  { name: "gender", label: "Gender", options: ["Male", "Female"] },
  { name: "Partner", label: "Partner", options: ["Yes", "No"] },
  { name: "Dependents", label: "Dependents", options: ["Yes", "No"] },
  { name: "PhoneService", label: "Phone Service", options: ["Yes", "No"] },
  { name: "MultipleLines", label: "Multiple Lines", options: ["Yes", "No", "No phone service"] },
  { name: "InternetService", label: "Internet Service", options: ["DSL", "Fiber optic", "No"] },
  { name: "OnlineSecurity", label: "Online Security", options: ["Yes", "No", "No internet service"] },
  { name: "OnlineBackup", label: "Online Backup", options: ["Yes", "No", "No internet service"] },
  { name: "DeviceProtection", label: "Device Protection", options: ["Yes", "No", "No internet service"] },
  { name: "TechSupport", label: "Tech Support", options: ["Yes", "No", "No internet service"] },
  { name: "StreamingTV", label: "Streaming TV", options: ["Yes", "No", "No internet service"] },
  { name: "StreamingMovies", label: "Streaming Movies", options: ["Yes", "No", "No internet service"] },
  { name: "Contract", label: "Contract", options: ["Month-to-month", "One year", "Two year"] },
  { name: "PaperlessBilling", label: "Paperless Billing", options: ["Yes", "No"] },
  { name: "PaymentMethod", label: "Payment Method", options: ["Electronic check", "Mailed check", "Bank transfer (automatic)", "Credit card (automatic)"] },
]

const defaults = {
  gender: "Male", SeniorCitizen: 0, Partner: "No", Dependents: "No",
  tenure: 12, PhoneService: "Yes", MultipleLines: "No",
  InternetService: "Fiber optic", OnlineSecurity: "No", OnlineBackup: "No",
  DeviceProtection: "No", TechSupport: "No", StreamingTV: "No",
  StreamingMovies: "No", Contract: "Month-to-month", PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check", MonthlyCharges: 70.0, TotalCharges: 840.0,
}

export default function CustomerForm({ onPredict, loading }) {
  const [values, setValues] = useState(defaults)

  const handleChange = (e) => {
    const val = e.target.type === "number" ? parseFloat(e.target.value) : e.target.value
    setValues({ ...values, [e.target.name]: val })
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
      <p className="text-white/50 text-xs uppercase tracking-widest">
        Customer Profile
      </p>

      {/* Numeric inputs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { name: "SeniorCitizen", label: "Senior Citizen", min: 0, max: 1 },
          { name: "tenure", label: "Tenure (months)", min: 0, max: 72 },
          { name: "MonthlyCharges", label: "Monthly Charges ($)", min: 0, max: 200 },
          { name: "TotalCharges", label: "Total Charges ($)", min: 0, max: 10000 },
        ].map((f) => (
          <div key={f.name} className="space-y-1">
            <label className="text-xs text-white/40">{f.label}</label>
            <input
              type="number"
              name={f.name}
              value={values[f.name]}
              min={f.min}
              max={f.max}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition"
            />
          </div>
        ))}
      </div>

      {/* Dropdowns */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {dropdowns.map((f) => (
          <div key={f.name} className="space-y-1">
            <label className="text-xs text-white/40">{f.label}</label>
            <select
              name={f.name}
              value={values[f.name]}
              onChange={handleChange}
              className="w-full bg-[#0a0f1e] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition"
            >
              {f.options.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <button
        onClick={() => onPredict(values)}
        disabled={loading}
        className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-bold py-3 rounded-xl transition-all duration-200 tracking-wide"
      >
        {loading ? "Analyzing..." : "Analyze Churn Risk →"}
      </button>
    </div>
  )
}