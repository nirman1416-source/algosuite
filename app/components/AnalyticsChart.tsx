"use client";

export default function AnalyticsChart() {
  return (
    <div className="bg-[#121826] p-6 rounded-xl mt-6 border border-gray-800">
      <h3 className="text-lg font-semibold mb-4">📊 Analytics</h3>

      <div className="h-40 flex items-end gap-3">
        {[30, 60, 40, 80, 50].map((val, i) => (
          <div
            key={i}
            className="flex-1 bg-blue-500 rounded"
            style={{ height: `${val}%` }}
          />
        ))}
      </div>

      <p className="text-xs text-gray-400 mt-4">
        💡 Highest activity on Thursday
      </p>
    </div>
  );
}