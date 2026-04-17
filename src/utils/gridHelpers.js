// Creates a fresh 2D grid with default cell state
export function createGrid(rows, cols) {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => createCell(row, col))
  );
}

export function createCell(row, col) {
  return {
    row,
    col,
    isWall: false,
    isStart: false,
    isEnd: false,
    isVisited: false,
    isPath: false,
    isCurrent: false,
    isNoPath: false,
  };
}

// Returns a new grid with the specified cell toggled as a wall
export function toggleWall(grid, row, col) {
  const newGrid = grid.map(r => r.map(c => ({ ...c })));
  const cell = newGrid[row][col];
  if (!cell.isStart && !cell.isEnd) {
    cell.isWall = !cell.isWall;
  }
  return newGrid;
}

// Returns a new grid with a wall forced on (used for drag)
export function setWall(grid, row, col) {
  const newGrid = grid.map(r => r.map(c => ({ ...c })));
  const cell = newGrid[row][col];
  if (!cell.isStart && !cell.isEnd) {
    cell.isWall = true;
  }
  return newGrid;
}

// Clears only visualization state (visited, path, current) — keeps walls & start/end
export function clearVisualization(grid) {
  return grid.map(r =>
    r.map(c => ({ ...c, isVisited: false, isPath: false, isCurrent: false, isNoPath: false }))
  );
}

// Resets entire grid to blank
export function clearAll(rows, cols) {
  return createGrid(rows, cols);
}

// Generates a random maze by scattering walls (~30% density)
export function generateRandomMaze(grid, rows, cols) {
  return grid.map(r =>
    r.map(c => {
      if (c.isStart || c.isEnd) return { ...c };
      return { ...c, isWall: Math.random() < 0.3, isVisited: false, isPath: false, isCurrent: false, isNoPath: false };
    })
  );
}

// Generates a maze using recursive division
export function generateRecursiveMaze(rows, cols, startNode, endNode) {
  const grid = createGrid(rows, cols);

  function divide(grid, rowStart, rowEnd, colStart, colEnd, orientation) {
    if (rowEnd - rowStart < 2 || colEnd - colStart < 2) return;

    const horizontal = orientation === 'horizontal';

    // Where to draw the wall
    const wallRow = horizontal
      ? rowStart + 1 + Math.floor(Math.random() * (rowEnd - rowStart - 1))
      : rowStart;
    const wallCol = horizontal
      ? colStart
      : colStart + 1 + Math.floor(Math.random() * (colEnd - colStart - 1));

    // Where to make the passage
    const passRow = horizontal
      ? wallRow
      : rowStart + Math.floor(Math.random() * (rowEnd - rowStart + 1));
    const passCol = horizontal
      ? colStart + Math.floor(Math.random() * (colEnd - colStart + 1))
      : wallCol;

    const dRow = horizontal ? 0 : 1;
    const dCol = horizontal ? 1 : 0;

    let r = horizontal ? wallRow : rowStart;
    let c = horizontal ? colStart : wallCol;

    const length = horizontal ? colEnd - colStart + 1 : rowEnd - rowStart + 1;

    for (let i = 0; i < length; i++) {
      const cell = grid[r] && grid[r][c];
      if (cell && !cell.isStart && !cell.isEnd && !(r === passRow && c === passCol)) {
        cell.isWall = true;
      }
      r += dRow;
      c += dCol;
    }

    const [nextOrientation] = chooseOrientation(
      horizontal ? rowStart : wallRow + 1,
      horizontal ? wallRow - 1 : rowEnd,
      horizontal ? colStart : colStart,
      horizontal ? colEnd : wallCol - 1
    );

    divide(
      grid,
      rowStart,
      horizontal ? wallRow - 1 : rowEnd,
      colStart,
      horizontal ? colEnd : wallCol - 1,
      nextOrientation
    );

    divide(
      grid,
      horizontal ? wallRow + 1 : rowStart,
      rowEnd,
      horizontal ? colStart : wallCol + 1,
      colEnd,
      chooseOrientation(
        horizontal ? wallRow + 1 : rowStart,
        rowEnd,
        horizontal ? colStart : wallCol + 1,
        colEnd
      )[0]
    );
  }

  function chooseOrientation(rowStart, rowEnd, colStart, colEnd) {
    const width = colEnd - colStart;
    const height = rowEnd - rowStart;
    if (width < height) return ['horizontal'];
    if (height < width) return ['vertical'];
    return [Math.random() < 0.5 ? 'horizontal' : 'vertical'];
  }

  // Set start and end
  if (startNode) {
    grid[startNode.row][startNode.col].isStart = true;
  }
  if (endNode) {
    grid[endNode.row][endNode.col].isEnd = true;
  }

  divide(grid, 0, rows - 1, 0, cols - 1, Math.random() < 0.5 ? 'horizontal' : 'vertical');

  return grid;
}
