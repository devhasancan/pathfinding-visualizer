function LegendItem({ color, label, border }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-4 h-4 rounded-sm ${color} ${border || ''}`} />
      <span className="text-xs text-slate-600">{label}</span>
    </div>
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 px-4 py-2 bg-slate-50 border-b border-slate-200">
      <LegendItem color="bg-white border border-slate-300" label="Empty" />
      <LegendItem color="bg-gray-800" label="Wall" />
      <LegendItem color="bg-emerald-500" label="Start" />
      <LegendItem color="bg-rose-500" label="End" />
      <LegendItem color="bg-blue-300" label="Visited" />
      <LegendItem color="bg-yellow-300" label="Path" />
      <LegendItem color="bg-red-300" label="No Path" />
    </div>
  );
}

export default Legend;
