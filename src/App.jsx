import { useEffect } from 'react';
import { usePathfinder } from './hooks/usePathfinder';
import Grid from './components/Grid';
import Controls from './components/Controls';
import Legend from './components/Legend';
import Stats from './components/Stats';

function App() {
  const {
    grid,
    startNode,
    endNode,
    drawMode,
    algorithm,
    speed,
    isRunning,
    stats,
    hasResult,
    setAlgorithm,
    setSpeed,
    setDrawMode,
    handleCellClick,
    handleCellEnter,
    visualize,
    resetPath,
    clearAllCells,
    generateMaze,
    generateRecursive,
  } = usePathfinder();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        visualize();
      } else if (e.code === 'KeyR') {
        resetPath();
      } else if (e.code === 'KeyC') {
        clearAllCells();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [visualize, resetPath, clearAllCells]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              🗺️ Search & Pathfinding Visualizer
            </h1>
            <p className="text-xs text-slate-500">
              Principles of Artificial Intelligence — BFS & DFS Algorithms
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400 space-y-0.5">
              <div>
                <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-xs font-mono">Space</kbd> Visualize
              </div>
              <div>
                <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-xs font-mono">R</kbd> Reset &nbsp;
                <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-xs font-mono">C</kbd> Clear
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Controls */}
      <Controls
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        speed={speed}
        setSpeed={setSpeed}
        drawMode={drawMode}
        setDrawMode={setDrawMode}
        isRunning={isRunning}
        hasStart={!!startNode}
        hasEnd={!!endNode}
        onVisualize={visualize}
        onResetPath={resetPath}
        onClearAll={clearAllCells}
        onGenerateMaze={generateMaze}
        onGenerateRecursive={generateRecursive}
      />

      {/* Legend */}
      <Legend />

      {/* Draw mode hint */}
      <div className="bg-white px-4 py-2 border-b border-slate-100">
        {drawMode === 'start' && !startNode && (
          <p className="text-xs text-emerald-700 font-medium">
            👆 Click a cell to place the start node
          </p>
        )}
        {drawMode === 'end' && !endNode && (
          <p className="text-xs text-rose-700 font-medium">
            👆 Click a cell to place the end node
          </p>
        )}
        {drawMode === 'wall' && (
          <p className="text-xs text-slate-600 font-medium">
            🖊️ Click or drag to draw walls
          </p>
        )}
        {drawMode === 'start' && startNode && (
          <p className="text-xs text-slate-500">
            Start and end nodes are set. Select Wall mode to draw walls.
          </p>
        )}
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-start p-6 gap-4">
        <Grid
          grid={grid}
          onCellClick={handleCellClick}
          onCellEnter={handleCellEnter}
        />

        {/* Stats */}
        {(stats?.bfs || stats?.dfs) && (
          <div className="w-full max-w-2xl rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <Stats stats={stats} />
          </div>
        )}

        {/* Algorithm info cards */}
        <div className="w-full max-w-2xl grid grid-cols-2 gap-3 mt-2">
          <div className={`rounded-xl p-4 border-2 transition-all ${algorithm === 'bfs' ? 'border-blue-400 bg-blue-50' : 'border-slate-200 bg-white'}`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <h3 className="text-sm font-bold text-blue-800">BFS — Breadth-First Search</h3>
            </div>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• Data structure: <strong>Queue (FIFO)</strong></li>
              <li>• Expands like a wave outward</li>
              <li>• <strong>Guarantees shortest path</strong></li>
              <li>• Time/Space: O(V + E)</li>
            </ul>
          </div>
          <div className={`rounded-xl p-4 border-2 transition-all ${algorithm === 'dfs' ? 'border-purple-400 bg-purple-50' : 'border-slate-200 bg-white'}`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <h3 className="text-sm font-bold text-purple-800">DFS — Depth-First Search</h3>
            </div>
            <ul className="text-xs text-slate-600 space-y-1">
              <li>• Data structure: <strong>Stack (LIFO)</strong></li>
              <li>• Dives deep into corridors first</li>
              <li>• Does <strong>not guarantee</strong> shortest path</li>
              <li>• Time/Space: O(V + E)</li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-slate-400 py-3 border-t border-slate-200">
        Principles of Artificial Intelligence — Search Algorithms Visualizer
      </footer>
    </div>
  );
}

export default App;
