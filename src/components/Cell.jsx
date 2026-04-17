import { memo } from 'react';

const Cell = memo(function Cell({ cell, onMouseDown, onMouseEnter, onMouseUp }) {
  const { isWall, isStart, isEnd, isVisited, isPath, isCurrent, isNoPath } = cell;

  let bg = 'bg-white';
  let extraClass = '';
  let border = 'border-slate-200';

  if (isWall) {
    bg = 'bg-gray-800';
    extraClass = 'cell-wall';
    border = 'border-gray-700';
  } else if (isStart) {
    bg = 'bg-emerald-500';
    border = 'border-emerald-600';
  } else if (isEnd) {
    bg = 'bg-rose-500';
    border = 'border-rose-600';
  } else if (isPath) {
    bg = 'bg-yellow-300';
    extraClass = 'cell-path';
    border = 'border-yellow-400';
  } else if (isNoPath) {
    bg = 'bg-red-300';
    extraClass = 'cell-nopath';
    border = 'border-red-400';
  } else if (isVisited) {
    bg = 'bg-blue-300';
    extraClass = 'cell-visited';
    border = 'border-blue-400';
  }

  return (
    <div
      className={`w-6 h-6 border ${border} ${bg} ${extraClass} cursor-pointer transition-colors`}
      style={{ flexShrink: 0 }}
      onMouseDown={() => onMouseDown(cell.row, cell.col)}
      onMouseEnter={() => onMouseEnter(cell.row, cell.col)}
      onMouseUp={onMouseUp}
    >
      {isStart && (
        <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">S</div>
      )}
      {isEnd && (
        <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">E</div>
      )}
    </div>
  );
});

export default Cell;
