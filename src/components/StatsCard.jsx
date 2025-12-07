export default function StatsCard({ label, value, highlight = false }) {
  return (
    <div
      className={`rounded-xl px-6 py-5 shadow-sm border transition-all duration-300 cursor-default
      ${highlight ? "bg-purple-600 text-white border-purple-700 shadow-md" : "bg-white border-gray-200 hover:shadow-md"}`}
    >
      <p
        className={`text-sm mb-1 font-medium tracking-wide
        ${highlight ? "text-purple-100" : "text-gray-500"}`}
      >
        {label}
      </p>

      <h3
        className={`text-2xl font-semibold
        ${highlight ? "text-white" : "text-gray-800"}`}
      >
        {value}
      </h3>
    </div>
  );
}
    