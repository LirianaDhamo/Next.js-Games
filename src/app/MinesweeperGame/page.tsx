"use client";

import { useState } from "react";

type Cell = {
  x: number;
  y: number;
  isBomb: boolean;
  isRevealed: boolean;
  adjacentBombs: number;
};

const SIZE = 8;
const BOMB_COUNT = 10;

const generateGrid = (): Cell[][] => {
  const grid: Cell[][] = Array.from({ length: SIZE }, (_, y) =>
    Array.from({ length: SIZE }, (_, x) => ({
      x,
      y,
      isBomb: false,
      isRevealed: false,
      adjacentBombs: 0,
    }))
  );

  // Place bombs
  let bombsPlaced = 0;
  while (bombsPlaced < BOMB_COUNT) {
    const x = Math.floor(Math.random() * SIZE);
    const y = Math.floor(Math.random() * SIZE);
    if (!grid[y][x].isBomb) {
      grid[y][x].isBomb = true;
      bombsPlaced++;
    }
  }

  // Calculate adjacent bombs
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (grid[y][x].isBomb) continue;
      const neighbors = getNeighbors(x, y);
      grid[y][x].adjacentBombs = neighbors.reduce(
        (count, [nx, ny]) => count + (grid[ny]?.[nx]?.isBomb ? 1 : 0),
        0
      );
    }
  }

  return grid;
};

const getNeighbors = (x: number, y: number): [number, number][] => {
  const dirs = [-1, 0, 1];
  return dirs
    .flatMap((dy) => dirs.map((dx) => [x + dx, y + dy] as [number, number]))
    .filter(
      ([nx, ny]) =>
        !(nx === x && ny === y) && nx >= 0 && ny >= 0 && nx < SIZE && ny < SIZE
    );
};

export default function MinesweeperGame() {
  const [grid, setGrid] = useState<Cell[][]>(generateGrid);
  const [gameOver, setGameOver] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);

  const revealCell = (x: number, y: number) => {
    if (gameOver || grid[y][x].isRevealed) return;

    const newGrid = grid.map((row) => row.map((cell) => ({ ...cell })));

    const floodFill = (cx: number, cy: number) => {
      const cell = newGrid[cy]?.[cx];
      if (!cell || cell.isRevealed || cell.isBomb) return;
      cell.isRevealed = true;
      setRevealedCount((prev) => prev + 1);
      if (cell.adjacentBombs === 0) {
        getNeighbors(cx, cy).forEach(([nx, ny]) => floodFill(nx, ny));
      }
    };

    const clickedCell = newGrid[y][x];
    if (clickedCell.isBomb) {
      clickedCell.isRevealed = true;
      setGameOver(true);
    } else {
      floodFill(x, y);
    }

    setGrid(newGrid);
  };

  const resetGame = () => {
    setGrid(generateGrid());
    setGameOver(false);
    setRevealedCount(0);
  };

    return (
    <div className="h-200px flex flex-col items-center bg-gradient-to-br from-purple-100 via-white to-purple-200 font-[Poppins] text-gray-800 px-8 py-24">
      {/* Title */}
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-12 text-purple-700 drop-shadow-lg select-none">
        💣 Minesweeper Lite
      </h1>

      {/* Grid & Overlay wrapper */}
      <div className="relative">
        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-70 z-20 rounded-xl shadow-lg p-6">
            <div className="bg-white rounded-2xl shadow-2xl text-center w-80 animate-pulse select-none">
              <h2 className="text-3xl font-extrabold text-red-600 mb-6">💥 Boom! You hit a bomb!</h2>
              <p className="text-gray-700 mb-6 text-lg font-semibold">
                Tiles Revealed: <span className="text-purple-700">{revealedCount}</span>
              </p>
              <button
                onClick={resetGame}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-transform transform hover:scale-105 active:scale-95"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Game Grid */}
        <div
          className="grid rounded-2xl bg-white shadow-inner p-3 border-4 border-purple-400"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, 44px)`,
            gridTemplateRows: `repeat(${SIZE}, 44px)`,
            gap: "6px",
          }}
        >
          {grid.flat().map((cell) => (
            <button
              key={`${cell.x}-${cell.y}`}
              onClick={() => revealCell(cell.x, cell.y)}
              className={`flex items-center justify-center rounded-lg text-xl font-bold border transition duration-200 select-none ${
                cell.isRevealed
                  ? "bg-white border-gray-300 text-gray-900"
                  : "bg-purple-200 border-purple-600 hover:bg-purple-300 cursor-pointer"
              }`}
              style={{ width: 44, height: 44 }}
            >
              {cell.isRevealed
                ? cell.isBomb
                  ? "💣"
                  : cell.adjacentBombs > 0
                  ? cell.adjacentBombs
                  : ""
                : ""}
            </button>
          ))}
        </div>
      </div>

      {/* Revealed tiles count */}
      <div className="mt-8 text-xl font-semibold text-gray-800 select-none">
        Tiles Revealed: <span className="text-purple-700">{revealedCount}</span>
      </div>
    </div>
  );
}
