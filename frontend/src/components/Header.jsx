export default function Header() {
  return (
    <div className="border-b border-white/10 pb-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-2 h-8 bg-cyan-400 rounded-full" />
        <h1 className="text-3xl font-bold tracking-tight">
          Churn<span className="text-cyan-400">Radar</span>
        </h1>
      </div>
      <p className="text-white/40 text-sm ml-5">
        Predict customer churn risk using deep learning
      </p>
    </div>
  )
}