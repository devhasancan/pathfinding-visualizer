import { useState, useCallback } from 'react';
import Cell from './Cell';

function Grid({ grid, onCellClick, onCellEnter }) {
  const [isMouseDown, setIsMouseDown] = useState(false);

  const handleMouseDown = useCallback((row, col) => {
    setIsMouseDown(true);
    onCellClick(row, col);
  }, [onCellClick]);

  const handleMouseEnter = useCallback((row, col) => {
    onCellEnter(row, col, isMouseDown);
  }, [onCellEnter, isMouseDown]);

  const handleMouseUp = useCallback(() => {
    setIsMouseDown(false);
  }, []);

  return (
    <div
      className="grid-container inline-block border-2 border-slate-300 rounded shadow-lg bg-white"
      onMouseLeave={() => setIsMouseDown(false)}
    >
      {grid.map((row, rowIdx) => (
        <div key={rowIdx} className="flex">
          {row.map((cell) => (
            <Cell
              key={`${cell.row}-${cell.col}`}
              cell={cell}
              onMouseDown={handleMouseDown}
              onMouseEnter={handleMouseEnter}
              onMouseUp={handleMouseUp}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Grid;
