function StatCard({ title, data, color }) {
  return (
    <div className={`flex-1 rounded-xl border-2 ${color} p-4 bg-white shadow-sm`}>
      <h3 className={`text-sm font-bold mb-3 ${color.includes('blue') ? 'text-blue-700' : 'text-purple-700'}`}>
        {title}
      </h3>
      {data ? (
        <div className="space-y-1.5">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Visited:</span>
            <span className="font-semibold text-slate-800">{data.visitedCount} cells</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Path Length:</span>
            <span className={`font-semibold ${data.found ? 'text-emerald-700' : 'text-red-600'}`}>
              {data.found ? `${data.pathLength} steps` : 'No Path Found'}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Time:</span>
            <span className="font-semibold text-slate-800">{data.execTime} ms</span>
          </div>
        </div>
      ) : (
        <p className="text-xs text-slate-400 italic">Not run yet</p>
      )}
    </div>
  );
}

function ComparisonRow({ label, bfsVal, dfsVal, highlight }) {
  return (
    <tr className={highlight ? 'bg-yellow-50' : ''}>
      <td className="px-3 py-1.5 text-xs text-slate-600 font-medium">{label}</td>
      <td className="px-3 py-1.5 text-xs text-center text-blue-700 font-semibold">{bfsVal}</td>
      <td className="px-3 py-1.5 text-xs text-center text-purple-700 font-semibold">{dfsVal}</td>
    </tr>
  );
}

function Stats({ stats }) {
  const bfs = stats?.bfs;
  const dfs = stats?.dfs;
  const bothRan = bfs && dfs;

  return (
    <div className="p-4 bg-slate-50 border-t border-slate-200">
      <h2 className="text-sm font-bold text-slate-700 mb-3">Statistics</h2>

      <div className="flex gap-3 mb-4">
        <StatCard title="BFS (Breadth-First Search)" data={bfs} color="border-blue-300" />
        <StatCard title="DFS (Depth-First Search)" data={dfs} color="border-purple-300" />
      </div>

      {bothRan && (
        <div>
          <h3 className="text-xs font-bold text-slate-600 mb-2">Comparison</h3>
          <table className="w-full border border-slate-200 rounded-lg overflow-hidden text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-3 py-2 text-xs text-slate-500 font-semibold">Property</th>
                <th className="px-3 py-2 text-xs text-blue-600 font-semibold text-center">BFS</th>
                <th className="px-3 py-2 text-xs text-purple-600 font-semibold text-center">DFS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <ComparisonRow
                label="Cells Visited"
                bfsVal={bfs.visitedCount}
                dfsVal={dfs.visitedCount}
                highlight={false}
              />
              <ComparisonRow
                label="Path Length"
                bfsVal={bfs.found ? bfs.pathLength : '—'}
                dfsVal={dfs.found ? dfs.pathLength : '—'}
                highlight={true}
              />
              <ComparisonRow
                label="Execution Time"
                bfsVal={`${bfs.execTime} ms`}
                dfsVal={`${dfs.execTime} ms`}
                highlight={false}
              />
              <ComparisonRow
                label="Shortest Path?"
                bfsVal="✓ Yes"
                dfsVal="✗ Not guaranteed"
                highlight={false}
              />
            </tbody>
          </table>
          {bfs.found && dfs.found && bfs.pathLength < dfs.pathLength && (
            <p className="mt-2 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg">
              ✓ BFS found a path {dfs.pathLength - bfs.pathLength} steps shorter than DFS (shortest path guarantee)
            </p>
          )}
          {bfs.found && dfs.found && bfs.pathLength === dfs.pathLength && (
            <p className="mt-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg">
              Both algorithms found a path of equal length.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Stats;
