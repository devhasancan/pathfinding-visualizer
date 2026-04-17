// BFS - uses queue (FIFO), guarantees shortest path in unweighted grid
export function bfs(grid, start, end) {
  const visitedOrder = [];
  const rows = grid.length;
  const cols = grid[0].length;

  // visited[row][col] = true if already enqueued
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  // parent[row][col] = { row, col } of the cell that discovered this one
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));

  const queue = [{ row: start.row, col: start.col }];
  visited[start.row][start.col] = true;

  const directions = [
    [-1, 0], // up
    [1, 0],  // down
    [0, -1], // left
    [0, 1],  // right
  ];

  while (queue.length > 0) {
    const current = queue.shift(); // FIFO
    visitedOrder.push(current);

    // Check if we reached the end
    if (current.row === end.row && current.col === end.col) {
      return { visitedOrder, path: reconstructPath(parent, start, end) };
    }

    for (const [dr, dc] of directions) {
      const newRow = current.row + dr;
      const newCol = current.col + dc;

      if (
        newRow >= 0 && newRow < rows &&
        newCol >= 0 && newCol < cols &&
        !visited[newRow][newCol] &&
        !grid[newRow][newCol].isWall
      ) {
        visited[newRow][newCol] = true;
        parent[newRow][newCol] = { row: current.row, col: current.col };
        queue.push({ row: newRow, col: newCol });
      }
    }
  }

  // No path found
  return { visitedOrder, path: [] };
}

// Trace back from end to start using parent pointers
function reconstructPath(parent, start, end) {
  const path = [];
  let current = { row: end.row, col: end.col };

  while (current !== null) {
    path.unshift(current);
    if (current.row === start.row && current.col === start.col) break;
    current = parent[current.row][current.col];
    if (!current) return []; // safety check
  }

  return path;
}
