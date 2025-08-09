"use client";

import { useEffect, useState, useRef } from "react";

export default function FallingDodgeGame() {
  const gameWidth = 700;
  const gameHeight = 500;
  const playerSize = 50;
  const obstacleSize = 50;
  const playerSpeed = 20;
  const obstacleSpeed = 3;
  const maxObstacles = 3; // max 3 obstacles simultaneously

  const [playerX, setPlayerX] = useState(gameWidth / 2 - playerSize / 2);
  const [obstacles, setObstacles] = useState([{ x: Math.random() * (gameWidth - obstacleSize), y: 0 }]);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const spawnTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Player movement handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return;
      if (e.key === "ArrowLeft") {
        setPlayerX((x) => Math.max(0, x - playerSpeed));
      } else if (e.key === "ArrowRight") {
        setPlayerX((x) => Math.min(gameWidth - playerSize, x + playerSpeed));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameOver]);

  // Game loop moves obstacles and checks collision
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setObstacles((obsArray) => {
        let collided = false;
        const updated = obsArray.map((obs) => {
          const newY = obs.y + obstacleSpeed;

          // Collision detection
          if (
            newY + obstacleSize > gameHeight - playerSize &&
            obs.x + obstacleSize > playerX &&
            obs.x < playerX + playerSize
          ) {
            collided = true;
          }

          // Reset obstacle if past bottom and increase score
          if (newY > gameHeight) {
            setScore((s) => s + 1);
            return { x: Math.random() * (gameWidth - obstacleSize), y: 0 };
          }

          return { ...obs, y: newY };
        });

        if (collided) setGameOver(true);
        return updated;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [playerX, gameOver]);

  // Spawn obstacles one by one with random delay
  useEffect(() => {
    if (gameOver) return;

    // If we have less than max obstacles, schedule spawning a new one
    if (obstacles.length < maxObstacles) {
      // Clear existing timer just in case
      if (spawnTimeoutRef.current) clearTimeout(spawnTimeoutRef.current);

      // Random delay between 1 and 3 seconds
      const delay = Math.random() * 2000 + 1000;

      spawnTimeoutRef.current = setTimeout(() => {
        // Add a new obstacle at a random horizontal position
        setObstacles((obsArray) => [
          ...obsArray,
          { x: Math.random() * (gameWidth - obstacleSize), y: 0 },
        ]);
      }, delay);
    }

    // Cleanup on unmount or dependencies change
    return () => {
      if (spawnTimeoutRef.current) clearTimeout(spawnTimeoutRef.current);
    };
  }, [obstacles.length, gameOver]);

  // Reset game handler
  const resetGame = () => {
    setPlayerX(gameWidth / 2 - playerSize / 2);
    setObstacles([{ x: Math.random() * (gameWidth - obstacleSize), y: 0 }]);
    setGameOver(false);
    setScore(0);
  };

  return (
    <div
      tabIndex={0}
      className="relative mx-auto mt-12 border-4 border-gray-600 rounded-md select-none outline-none"
      style={{ width: gameWidth, height: gameHeight, background: "linear-gradient(135deg, #fef3c7, #fbcfe8, #c7d2fe)" }}
    >
      {/* Player */}
      <div
        className="absolute bottom-0 rounded-lg bg-blue-600 transition-left duration-100"
        style={{
          width: playerSize,
          height: playerSize,
          left: playerX,
        }}
      ></div>

      {/* Obstacles */}
      {obstacles.map((obs, idx) => (
        <div
          key={idx}
          className="absolute rounded-lg bg-red-600"
          style={{
            width: obstacleSize,
            height: obstacleSize,
            top: obs.y,
            left: obs.x,
          }}
        ></div>
      ))}

      {/* Score */}
      <div className="absolute top-2 left-2 font-bold text-lg text-gray-700 select-none">
        Score: {score}
      </div>

      {/* Game Over message */}
      {gameOver && (
        <div className="absolute top-2/4 left-2/4 transform -translate-x-2/4 -translate-y-2/4 bg-white bg-opacity-90 p-5 rounded-lg text-center shadow-lg">
          <h2 className="mb-3 text-red-600 text-2xl font-bold">💥 Game Over!</h2>
          <button
            onClick={resetGame}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded cursor-pointer transition"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
