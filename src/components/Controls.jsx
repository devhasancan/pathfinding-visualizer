function Controls({
  algorithm,
  setAlgorithm,
  speed,
  setSpeed,
  drawMode,
  setDrawMode,
  isRunning,
  hasStart,
  hasEnd,
  onVisualize,
  onResetPath,
  onClearAll,
  onGenerateMaze,
  onGenerateRecursive,
}) {
  const canVisualize = hasStart && hasEnd && !isRunning;

  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-white border-b border-slate-200 shadow-sm">
      {/* Algorithm selector */}
      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
        <button
          onClick={() => setAlgorithm('bfs')}
          className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all ${
            algorithm === 'bfs'
              ? 'bg-blue-600 text-white shadow'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
          disabled={isRunning}
          title="Breadth-First Search — guarantees shortest path"
        >
          BFS
        </button>
        <button
          onClick={() => setAlgorithm('dfs')}
          className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all ${
            algorithm === 'dfs'
              ? 'bg-purple-600 text-white shadow'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
          disabled={isRunning}
          title="Depth-First Search — explores deep before backtracking"
        >
          DFS
        </button>
      </div>

      {/* Speed selector */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 font-medium">Speed:</span>
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {['fast', 'medium', 'slow'].map(s => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                speed === s
                  ? 'bg-white shadow text-slate-800'
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
              disabled={isRunning}
            >
              {s === 'fast' ? 'Fast' : s === 'medium' ? 'Medium' : 'Slow'}
            </button>
          ))}
        </div>
      </div>

      {/* Draw mode */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 font-medium">Draw:</span>
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {[
            { key: 'start', label: 'Start', color: 'bg-emerald-500' },
            { key: 'end', label: 'End', color: 'bg-rose-500' },
            { key: 'wall', label: 'Wall', color: 'bg-gray-700' },
          ].map(({ key, label, color }) => (
            <button
              key={key}
              onClick={() => setDrawMode(key)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all ${
                drawMode === key
                  ? 'bg-white shadow text-slate-800'
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
              disabled={isRunning}
            >
              <span className={`w-2.5 h-2.5 rounded-sm ${color}`} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Separator */}
      <div className="w-px h-8 bg-slate-200" />

      {/* Action buttons */}
      <button
        onClick={onVisualize}
        disabled={!canVisualize}
        className={`px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
          canVisualize
            ? algorithm === 'bfs'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-purple-600 hover:bg-purple-700 text-white'
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
        title="Press Space to visualize"
      >
        {isRunning ? '⏳ Running...' : `▶ Visualize ${algorithm.toUpperCase()}`}
      </button>

      <button
        onClick={onResetPath}
        disabled={isRunning}
        className="px-4 py-2 rounded-lg text-sm font-medium bg-amber-100 hover:bg-amber-200 text-amber-800 transition-all disabled:opacity-50"
        title="Press R"
      >
        ↺ Reset Path
      </button>

      <button
        onClick={onClearAll}
        disabled={isRunning}
        className="px-4 py-2 rounded-lg text-sm font-medium bg-red-100 hover:bg-red-200 text-red-700 transition-all disabled:opacity-50"
        title="Press C"
      >
        ✕ Clear All
      </button>

      {/* Maze generators */}
      <div className="flex items-center gap-1">
        <button
          onClick={onGenerateMaze}
          disabled={isRunning}
          className="px-3 py-2 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all disabled:opacity-50"
          title="Randomly scattered walls"
        >
          🎲 Random Maze
        </button>
        <button
          onClick={onGenerateRecursive}
          disabled={isRunning}
          className="px-3 py-2 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all disabled:opacity-50"
          title="Recursive division maze"
        >
          🌀 Generate Maze
        </button>
      </div>
    </div>
  );
}

export default Controls;
