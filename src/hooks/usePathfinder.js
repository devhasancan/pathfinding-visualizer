import { useState, useRef, useCallback } from 'react';
import { bfs } from '../algorithms/bfs';
import { dfs } from '../algorithms/dfs';
import {
  createGrid,
  toggleWall,
  setWall,
  clearVisualization,
  clearAll,
  generateRandomMaze,
  generateRecursiveMaze,
} from '../utils/gridHelpers';

const ROWS = 20;
const COLS = 25;

// Speed presets: delay in ms between animation frames
const SPEED_MAP = { fast: 15, medium: 50, slow: 120 };

export function usePathfinder() {
  const [grid, setGrid] = useState(() => createGrid(ROWS, COLS));
  const [startNode, setStartNode] = useState(null);
  const [endNode, setEndNode] = useState(null);
  const [drawMode, setDrawMode] = useState('start'); // 'start' | 'end' | 'wall'
  const [algorithm, setAlgorithm] = useState('bfs');
  const [speed, setSpeed] = useState('medium');
  const [isRunning, setIsRunning] = useState(false);
  const [stats, setStats] = useState(null); // { bfs: {...}, dfs: {...} }
  const [hasResult, setHasResult] = useState(false);

  const timeoutsRef = useRef([]);

  // Clear all pending animation timeouts
  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(id => clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  // Handle cell click
  const handleCellClick = useCallback((row, col) => {
    if (isRunning) return;

    setGrid(prev => {
      const cell = prev[row][col];

      if (drawMode === 'start') {
        // Remove old start
        const newGrid = prev.map(r =>
          r.map(c => ({ ...c, isStart: false }))
        );
        newGrid[row][col] = { ...newGrid[row][col], isStart: true, isWall: false, isEnd: false };
        setStartNode({ row, col });
        setDrawMode('end');
        return newGrid;
      }

      if (drawMode === 'end') {
        // Remove old end
        const newGrid = prev.map(r =>
          r.map(c => ({ ...c, isEnd: false }))
        );
        newGrid[row][col] = { ...newGrid[row][col], isEnd: true, isWall: false, isStart: false };
        setEndNode({ row, col });
        setDrawMode('wall');
        return newGrid;
      }

      // Wall mode
      if (!cell.isStart && !cell.isEnd) {
        return toggleWall(prev, row, col);
      }
      return prev;
    });
  }, [isRunning, drawMode]);

  // Handle mouse drag for wall drawing
  const handleCellEnter = useCallback((row, col, isMouseDown) => {
    if (!isMouseDown || isRunning || drawMode !== 'wall') return;
    setGrid(prev => {
      const cell = prev[row][col];
      if (!cell.isStart && !cell.isEnd && !cell.isWall) {
        return setWall(prev, row, col);
      }
      return prev;
    });
  }, [isRunning, drawMode]);

  // Run the selected algorithm with animation
  const visualize = useCallback(() => {
    if (!startNode || !endNode || isRunning) return;

    clearTimeouts();

    // Clear previous visualization
    const freshGrid = clearVisualization(grid);
    setGrid(freshGrid);
    setHasResult(false);
    setIsRunning(true);

    const startTime = performance.now();
    const algorithmFn = algorithm === 'bfs' ? bfs : dfs;
    const { visitedOrder, path } = algorithmFn(freshGrid, startNode, endNode);
    const endTime = performance.now();
    const execTime = (endTime - startTime).toFixed(2);

    const delay = SPEED_MAP[speed];
    const totalAnimations = visitedOrder.length + path.length;

    // Animate visited cells
    visitedOrder.forEach((cell, i) => {
      const id = setTimeout(() => {
        setGrid(prev => {
          const newGrid = prev.map(r => r.map(c => ({ ...c })));
          const c = newGrid[cell.row][cell.col];
          if (!c.isStart && !c.isEnd) {
            c.isVisited = true;
          }
          return newGrid;
        });
      }, i * delay);
      timeoutsRef.current.push(id);
    });

    if (path.length > 0) {
      // Animate the final path after all visited cells are shown
      path.forEach((cell, i) => {
        const id = setTimeout(() => {
          setGrid(prev => {
            const newGrid = prev.map(r => r.map(c => ({ ...c })));
            const c = newGrid[cell.row][cell.col];
            if (!c.isStart && !c.isEnd) {
              c.isPath = true;
              c.isVisited = false;
            }
            return newGrid;
          });

          // Mark done after last path cell
          if (i === path.length - 1) {
            setIsRunning(false);
            setHasResult(true);
            setStats(prev => ({
              ...prev,
              [algorithm]: {
                visitedCount: visitedOrder.length,
                pathLength: path.length,
                execTime,
                found: true,
              },
            }));
          }
        }, visitedOrder.length * delay + i * delay * 1.5);
        timeoutsRef.current.push(id);
      });
    } else {
      // No path found — turn visited cells to noPath color
      const noPathId = setTimeout(() => {
        setGrid(prev =>
          prev.map(r =>
            r.map(c => {
              if (c.isVisited && !c.isStart && !c.isEnd) {
                return { ...c, isVisited: false, isNoPath: true };
              }
              return c;
            })
          )
        );
        setIsRunning(false);
        setHasResult(true);
        setStats(prev => ({
          ...prev,
          [algorithm]: {
            visitedCount: visitedOrder.length,
            pathLength: 0,
            execTime,
            found: false,
          },
        }));
      }, visitedOrder.length * delay + 100);
      timeoutsRef.current.push(noPathId);
    }
  }, [startNode, endNode, isRunning, grid, algorithm, speed, clearTimeouts]);

  // Reset only visualization
  const resetPath = useCallback(() => {
    if (isRunning) {
      clearTimeouts();
      setIsRunning(false);
    }
    setGrid(prev => clearVisualization(prev));
    setHasResult(false);
  }, [isRunning, clearTimeouts]);

  // Reset everything
  const clearAllCells = useCallback(() => {
    if (isRunning) {
      clearTimeouts();
      setIsRunning(false);
    }
    setGrid(clearAll(ROWS, COLS));
    setStartNode(null);
    setEndNode(null);
    setDrawMode('start');
    setStats(null);
    setHasResult(false);
  }, [isRunning, clearTimeouts]);

  // Generate random maze
  const generateMaze = useCallback(() => {
    if (isRunning) return;
    clearTimeouts();

    const newGrid = generateRandomMaze(grid, ROWS, COLS);
    setGrid(newGrid);
    setStats(null);
    setHasResult(false);
  }, [isRunning, grid, clearTimeouts]);

  // Generate recursive division maze
  const generateRecursive = useCallback(() => {
    if (isRunning) return;
    clearTimeouts();

    const newGrid = generateRecursiveMaze(ROWS, COLS, startNode, endNode);
    // Re-apply start/end markers from state (they may have been set)
    setGrid(newGrid);
    setStats(null);
    setHasResult(false);
  }, [isRunning, startNode, endNode, clearTimeouts]);

  return {
    grid,
    startNode,
    endNode,
    drawMode,
    algorithm,
    speed,
    isRunning,
    stats,
    hasResult,
    rows: ROWS,
    cols: COLS,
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
  };
}
