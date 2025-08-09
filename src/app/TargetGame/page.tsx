"use client";

import { useEffect, useRef, useState } from "react";

const GRID_SIZE = 6;
const CELL_SIZE = 60;
const INITIAL_TIME = 2000; // milliseconds

type Coord = { x: number; y: number };

export default function TargetGame() {
  const [target, setTarget] = useState<Coord | null>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const placeNewTarget = () => {
    const x = Math.floor(Math.random() * GRID_SIZE);
    const y = Math.floor(Math.random() * GRID_SIZE);
    setTarget({ x, y });

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setGameOver(true);
    }, INITIAL_TIME - score * 100); // gets faster
  };

  const handleClick = (x: number, y: number) => {
    if (target && x === target.x && y === target.y) {
      setScore((prev) => prev + 1);
      placeNewTarget();
    } else {
      setGameOver(true);
    }
  };

  const resetGame = () => {
    setScore(0);
    setGameOver(false);
    placeNewTarget();
  };

  useEffect(() => {
    placeNewTarget();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

    return (
    <div className="h-200px flex flex-col items-center bg-gradient-to-br from-red-100 via-white to-red-200 font-[Poppins] text-gray-800 px-8 py-24">
        {/* Game Title */}
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-12 text-red-600 drop-shadow-lg select-none">
        🎯 Target Click Game
        </h1>

        {/* Game Board Wrapper */}
        <div className="relative w-max">
        {/* Game Over Overlay */}
        {gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 z-20 rounded-xl shadow-lg">
            <div className="bg-white p-10 rounded-2xl shadow-2xl text-center w-80 animate-bounce select-none">
                <h2 className="text-3xl font-extrabold text-red-600 mb-6">💥 Game Over!</h2>
                <p className="text-gray-700 mb-6 text-xl font-semibold">
                Final Score: <span className="text-red-600">{score}</span>
                </p>
                <button
                onClick={resetGame}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-transform transform hover:scale-105 active:scale-95"
                >
                🔁 Play Again
                </button>
            </div>
            </div>
        )}

        {/* Game Grid */}
        <div
            className="grid border-8 border-red-700 rounded-2xl bg-white shadow-inner p-4"
            style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
            gap: "10px",
            }}
        >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isTarget = target?.x === x && target?.y === y;

            return (
                <div
                key={i}
                onClick={() => !gameOver && handleClick(x, y)}
                className={`flex items-center justify-center rounded-xl shadow-md text-3xl font-extrabold select-none transition duration-200 ${
                    isTarget
                    ? "bg-red-500 hover:bg-red-600 text-white cursor-pointer animate-pulse"
                    : "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                }`}
                style={{
                    width: CELL_SIZE,
                    height: CELL_SIZE,
                }}
                >
                {isTarget ? "🎯" : ""}
                </div>
            );
            })}
        </div>
        </div>

        {/* Score Display */}
        <div className="mt-8 text-2xl font-semibold text-gray-900 select-none">
        🧮 Score: <span className="text-red-600">{score}</span>
        </div>

        {/* Instructions */}
        <p className="mt-6 max-w-lg text-center text-gray-600 italic select-none">
        Click the red target before time runs out! It gets faster as you go. Can you keep up? 🔥
        </p>
    </div>
    );
}
