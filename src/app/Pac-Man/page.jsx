"use client";

import { useState, useEffect } from "react";

const gridSize = 10; // 10x10 grid
const totalDots = 20;

export default function PacManGame() {
  const [pacman, setPacman] = useState({ x: 0, y: 0 });
  const [dots, setDots] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const newDots = [];
    while (newDots.length < totalDots) {
      const pos = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize),
      };
      if (
        !(pos.x === 0 && pos.y === 0) &&
        !newDots.some((d) => d.x === pos.x && d.y === pos.y)
      ) {
        newDots.push(pos);
      }
    }
    setDots(newDots);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      setPacman((prev) => {
        let { x, y } = prev;
        if (e.key === "ArrowUp" && y > 0) y--;
        else if (e.key === "ArrowDown" && y < gridSize - 1) y++;
        else if (e.key === "ArrowLeft" && x > 0) x--;
        else if (e.key === "ArrowRight" && x < gridSize - 1) x++;

        return { x, y };
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    setDots((dots) => {
      const index = dots.findIndex((d) => d.x === pacman.x && d.y === pacman.y);
      if (index !== -1) {
        setScore((score) => score + 1);
        const newDots = [...dots];
        newDots.splice(index, 1);
        return newDots;
      }
      return dots;
    });
  }, [pacman]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black p-6">
      <h1 className="text-yellow-400 text-4xl mb-6 font-bold">🟡 Pac-Man Dot Eater</h1>
      <p className="text-white mb-4 text-lg">Use arrow keys to move Pac-Man and eat all the dots!</p>
      <p className="text-white mb-6 text-xl">Score: {score}</p>

      <div
        className="grid grid-cols-10 grid-rows-10 gap-1 bg-gray-900 p-2 rounded"
        style={{ width: "400px", height: "400px" }}
      >
        {Array.from({ length: gridSize * gridSize }).map((_, i) => {
          const x = i % gridSize;
          const y = Math.floor(i / gridSize);

          const isPacman = pacman.x === x && pacman.y === y;
          const isDot = dots.some((d) => d.x === x && d.y === y);

          return (
            <div
              key={i}
              className={`w-full h-full flex items-center justify-center rounded ${
                isPacman ? "bg-yellow-400" : isDot ? "bg-white rounded-full" : "bg-gray-800"
              }`}
            >
              {isPacman && (
                <div
                  className="w-8 h-8 rounded-full bg-yellow-400 relative"
                  style={{
                    clipPath: "polygon(100% 50%, 0% 0%, 0% 100%)",
                  }}
                ></div>
              )}
              {!isPacman && isDot && <div className="w-3 h-3 bg-white rounded-full"></div>}
            </div>
          );
        })}
      </div>

      {score === totalDots && (
        <p className="mt-6 text-green-400 text-2xl font-bold">
          🎉 You ate all the dots! You win!
        </p>
      )}
    </div>
  );
}
