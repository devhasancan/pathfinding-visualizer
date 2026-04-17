# Pathfinding Visualizer

A web-based visualizer for Breadth-First Search (BFS) and Depth-First Search (DFS) algorithms on a 2D grid. Built for the *Principles of Artificial Intelligence* course to demonstrate how these two classic search algorithms explore a graph and find paths.

## What it does

- Interactive 25×20 grid where you can place a start node, an end node, and draw walls
- Step-by-step animated visualization of BFS and DFS
- Adjustable animation speed (fast / medium / slow)
- Side-by-side stats comparison between the two algorithms (visited cells, path length, execution time)
- Random maze generation
- Handles the "no path found" case

## Tech Stack

- React
- Vite
- Tailwind CSS
- Plain JavaScript (no pathfinding libraries — both algorithms written from scratch)

## How to run

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

## Project Structure

src/
├── algorithms/
│   ├── bfs.js              # BFS pure function
│   └── dfs.js              # DFS pure function
├── components/
│   ├── Grid.jsx
│   ├── Cell.jsx
│   ├── Controls.jsx
│   ├── Legend.jsx
│   └── Stats.jsx
├── hooks/
│   └── usePathfinder.js    # Core logic: state, animation, interactions
├── utils/
│   └── gridHelpers.js      # Grid creation, wall toggle, maze generation
├── App.jsx
└── main.jsx

## How to use

1. Click a cell to place the start node (green)
2. Click another cell to place the end node (red)
3. Click or drag to draw walls
4. Select BFS or DFS from the toolbar
5. Click Visualize and watch the animation
6. Reset the path and try the other algorithm to compare

Keyboard shortcuts: `Space` to visualize, `R` to reset path, `C` to clear all.

## Algorithms

**BFS (Breadth-First Search)** — uses a queue (FIFO). Explores the grid level by level, spreading outward like a wave. Guaranteed to find the shortest path in an unweighted grid.

**DFS (Depth-First Search)** — uses a stack (LIFO). Dives deep into one direction before backtracking. Finds a path but not necessarily the shortest one.