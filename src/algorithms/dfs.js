// DFS - uses stack (LIFO), explores deep before backtracking, no shortest path guarantee
export function dfs(grid, start, end) {
  const visitedOrder = [];
  const rows = grid.length;
  const cols = grid[0].length;

  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));

  const stack = [{ row: start.row, col: start.col }];

  const directions = [
    [-1, 0], // up
    [1, 0],  // down
    [0, -1], // left
    [0, 1],  // right
  ];

  while (stack.length > 0) {
    const current = stack.pop(); // LIFO

    // Skip if already visited (can happen with stack-based DFS)
    if (visited[current.row][current.col]) continue;

    visited[current.row][current.col] = true;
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
        // Only set parent if not yet visited (first discovery wins)
        if (parent[newRow][newCol] === null && !(newRow === start.row && newCol === start.col)) {
          parent[newRow][newCol] = { row: current.row, col: current.col };
        }
        stack.push({ row: newRow, col: newCol });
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
