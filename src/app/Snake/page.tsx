"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const BOARD_SIZE = 20;
const CELL_SIZE = 36; // size of each cell in px (width and height)
const GAP_SIZE = 4;   // gap between cells in px

const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: 0 };

type Coord = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Coord[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Coord>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Coord>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const moveInterval = useRef<NodeJS.Timeout | null>(null);

  const randomFood = useCallback((): Coord => {
    let newFood: Coord;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
      if (!snake.some((s) => s.x === newFood.x && s.y === newFood.y)) break;
    }
    return newFood;
  }, [snake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return;

      // Prevent scrolling for arrow keys
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }

      switch (e.key) {
        case "ArrowUp":
          if (direction.y === 1) break;
          setDirection({ x: 0, y: -1 });
          break;
        case "ArrowDown":
          if (direction.y === -1) break;
          setDirection({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
          if (direction.x === 1) break;
          setDirection({ x: -1, y: 0 });
          break;
        case "ArrowRight":
          if (direction.x === -1) break;
          setDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown, { passive: false });
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction, gameOver]);

  useEffect(() => {
    if (gameOver) {
      if (moveInterval.current) clearInterval(moveInterval.current);
      return;
    }

    moveInterval.current = setInterval(() => {
      setSnake((prevSnake) => {
        if (direction.x === 0 && direction.y === 0) return prevSnake;

        const newHead = {
          x: prevSnake[0].x + direction.x,
          y: prevSnake[0].y + direction.y,
        };

        // Game over if hitting border
        if (
          newHead.x < 0 ||
          newHead.y < 0 ||
          newHead.x >= BOARD_SIZE ||
          newHead.y >= BOARD_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Game over if hitting self
        if (prevSnake.some((s) => s.x === newHead.x && s.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 1);
          setFood(randomFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 150);

    return () => {
      if (moveInterval.current) clearInterval(moveInterval.current);
    };
  }, [direction, food, gameOver, randomFood]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(randomFood());
    setGameOver(false);
    setScore(0);
  };

  return (
    <div className="px-6 flex flex-col items-center font-[Poppins] text-gray-800 relative h-200px">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        🐍 Snake Game (Border Ends Game)
      </h1>

      <div className="relative">
        {/* Game Over overlay */}
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 z-20 rounded-lg">
            <div className="bg-white p-6 rounded shadow-lg text-center max-w-xs w-full">
              <h2 className="text-red-600 text-2xl font-bold mb-3">Game Over!</h2>
              <button
                onClick={resetGame}
                className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded transition"
              >
                Play Again
              </button>
            </div>
          </div>
        )}

        {/* The game board */}
        <div
          tabIndex={0}
          className="relative rounded border-4 border-green-800"
          style={{
            width: BOARD_SIZE * (CELL_SIZE + GAP_SIZE) - GAP_SIZE,
            height: BOARD_SIZE * (CELL_SIZE + GAP_SIZE) - GAP_SIZE,
            backgroundColor: "#bbf7d0",
            outline: "none",
            display: "flex",
            flexDirection: "column",
            userSelect: "none",
          }}
        >
          {Array.from({ length: BOARD_SIZE }).map((_, row) => (
            <div
              key={row}
              className="flex"
              style={{ gap: `${GAP_SIZE}px`, marginBottom: row === BOARD_SIZE - 1 ? 0 : GAP_SIZE }}
            >
              {Array.from({ length: BOARD_SIZE }).map((_, col) => {
                const isHead = snake[0].x === col && snake[0].y === row;
                const isBody = snake.some((s, i) => i !== 0 && s.x === col && s.y === row);
                const isFood = food.x === col && food.y === row;

                return (
                  <div
                    key={col}
                    className="flex items-center justify-center select-none"
                    style={{
                      width: CELL_SIZE,
                      height: CELL_SIZE,
                      fontSize: CELL_SIZE * 0.8,
                      lineHeight: 1,
                    }}
                  >
                    {isHead ? "🟢" : isBody ? "🟩" : isFood ? "🍒" : ""}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 text-lg font-semibold text-gray-700">Score: {score}</div>

      <p className="mt-6 text-sm text-gray-500 max-w-md text-center">
        Use arrow keys to control the snake. Eat cherries. Avoid walls!
      </p>
    </div>
  );
}
