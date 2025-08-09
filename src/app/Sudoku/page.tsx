"use client";

import React, { useState, useEffect, useCallback } from "react";

type Difficulty = "easy" | "medium" | "hard";

const puzzles: Record<Difficulty, number[][][]> = {
  easy: [
    [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9],
    ],
    [
      [0, 2, 6, 4, 0, 0, 7, 0, 9],
      [5, 8, 7, 0, 0, 0, 0, 6, 0],
      [0, 9, 0, 1, 0, 0, 0, 0, 0],
      [8, 0, 0, 0, 0, 5, 0, 0, 3],
      [0, 0, 1, 0, 3, 0, 6, 0, 0],
      [7, 0, 0, 9, 0, 0, 0, 0, 2],
      [0, 0, 0, 0, 0, 7, 0, 9, 0],
      [0, 7, 0, 0, 0, 0, 4, 1, 8],
      [9, 0, 8, 0, 0, 1, 5, 7, 0],
    ],
  ],
  medium: [
    [
      [0, 0, 0, 0, 0, 3, 0, 7, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 9, 7, 0, 0, 0, 0, 1, 0],
      [0, 0, 6, 0, 0, 0, 3, 0, 1],
      [0, 2, 0, 0, 0, 0, 0, 9, 0],
      [8, 0, 9, 0, 0, 0, 6, 0, 0],
      [0, 5, 0, 0, 0, 0, 4, 3, 0],
      [7, 0, 0, 0, 6, 0, 0, 0, 0],
      [0, 4, 0, 7, 0, 0, 0, 0, 0],
    ],
    [
      [0, 0, 3, 0, 0, 7, 0, 0, 6],
      [0, 0, 0, 0, 9, 1, 0, 8, 0],
      [0, 5, 0, 0, 0, 0, 0, 7, 0],
      [0, 7, 0, 0, 6, 0, 0, 0, 0],
      [6, 0, 0, 8, 0, 5, 0, 0, 7],
      [0, 0, 0, 0, 2, 0, 0, 6, 0],
      [0, 3, 0, 0, 0, 0, 0, 9, 0],
      [0, 0, 0, 4, 7, 0, 0, 0, 0],
      [7, 0, 0, 9, 0, 0, 1, 0, 0],
    ],
  ],
  hard: [
    [
      [0, 0, 0, 6, 0, 0, 4, 0, 0],
      [7, 0, 0, 0, 0, 3, 6, 0, 0],
      [0, 0, 0, 0, 9, 1, 0, 8, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 5, 0, 1, 8, 0, 0, 0, 3],
      [0, 0, 0, 3, 0, 6, 0, 4, 5],
      [0, 4, 0, 2, 0, 0, 0, 6, 0],
      [9, 0, 3, 0, 0, 0, 0, 0, 0],
      [0, 2, 0, 0, 0, 0, 1, 0, 0],
    ],
    [
      [0, 0, 5, 0, 0, 0, 0, 1, 7],
      [3, 0, 0, 0, 7, 0, 0, 0, 0],
      [0, 8, 0, 0, 0, 4, 0, 0, 0],
      [0, 0, 0, 7, 0, 0, 2, 0, 0],
      [6, 0, 0, 0, 0, 0, 0, 0, 9],
      [0, 0, 1, 0, 0, 6, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 6, 0],
      [0, 0, 0, 0, 3, 0, 0, 0, 8],
      [4, 7, 0, 0, 0, 0, 9, 0, 0],
    ],
  ],
};

const SudokuGame: React.FC = () => {
  type Coord = { row: number; col: number };

  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [board, setBoard] = useState<number[][]>([]);
  const [mistakes, setMistakes] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [selectedCell, setSelectedCell] = useState<Coord | null>(null);
  const [correctCells, setCorrectCells] = useState<Set<string>>(new Set());
  const [incorrectCells, setIncorrectCells] = useState<Set<string>>(new Set());

  // Pick a random puzzle from difficulty
  const pickRandomPuzzle = useCallback((): number[][] => {
    const arr = puzzles[difficulty];
    const puzzle = arr[Math.floor(Math.random() * arr.length)];
    return puzzle.map(row => [...row]);
  }, [difficulty]);

  // Reset game when difficulty changes or user resets
  const handleReset = useCallback(() => {
    setBoard(pickRandomPuzzle());
    setMistakes(3);
    setGameOver(false);
    setSelectedCell(null);
    setCorrectCells(new Set());
    setIncorrectCells(new Set());
  }, [pickRandomPuzzle]);

  useEffect(() => {
    handleReset();
  }, [handleReset]);

  const isValidMove = (board: number[][], row: number, col: number, val: number) => {
    for (let c = 0; c < 9; c++) {
      if (board[row][c] === val && c !== col) return false;
    }
    for (let r = 0; r < 9; r++) {
      if (board[r][col] === val && r !== row) return false;
    }
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let r = boxRow; r < boxRow + 3; r++) {
      for (let c = boxCol; c < boxCol + 3; c++) {
        if (board[r][c] === val && (r !== row || c !== col)) return false;
      }
    }
    return true;
  };

  const handleInput = (row: number, col: number, value: string) => {
    if (gameOver) return;

    const val = Number(value);
    if (value === "" || (val >= 1 && val <= 9)) {
      setBoard((prev) => {
        const newBoard = prev.map(r => [...r]);
        newBoard[row][col] = val;

        // Reset highlights for this cell
        const cellKey = `${row}-${col}`;
        setCorrectCells((set) => {
          const copy = new Set(set);
          copy.delete(cellKey);
          return copy;
        });
        setIncorrectCells((set) => {
          const copy = new Set(set);
          copy.delete(cellKey);
          return copy;
        });

        if (val !== 0) {
          if (isValidMove(newBoard, row, col, val)) {
            // Mark correct
            setCorrectCells((set) => new Set(set).add(cellKey));
            setIncorrectCells((set) => {
              const copy = new Set(set);
              copy.delete(cellKey);
              return copy;
            });
          } else {
            // Mark incorrect and reduce mistakes
            setIncorrectCells((set) => new Set(set).add(cellKey));
            setCorrectCells((set) => {
              const copy = new Set(set);
              copy.delete(cellKey);
              return copy;
            });
            setMistakes((m) => {
              const newMistakes = m - 1;
              if (newMistakes <= 0) setGameOver(true);
              return newMistakes;
            });
          }
        }

        return newBoard;
      });
    }
  };

  // Check if board is completely solved
  const checkWin = () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0 || !isValidMove(board, r, c, board[r][c])) {
          return false;
        }
      }
    }
    return true;
  };

  // When user clicks a cell, highlight all cells with the same number
  const handleCellClick = (row: number, col: number) => {
    const val = board[row][col];
    if (val === 0) {
      setSelectedCell(null);
      return;
    }
    setSelectedCell({ row, col });
  };

  // Compute cells to highlight with the same number as selectedCell
  const highlightCells = React.useMemo(() => {
    if (!selectedCell) return new Set<string>();
    const val = board[selectedCell.row][selectedCell.col];
    if (val === 0) return new Set<string>();
    const set = new Set<string>();
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === val) set.add(`${r}-${c}`);
      }
    }
    return set;
  }, [selectedCell, board]);

  // List of difficulty levels for buttons
  const levels: Difficulty[] = ["easy", "medium", "hard"];

  return (
    <div className="p-6 max-w-xl mx-auto font-[Poppins] select-none bg-green-50 rounded-xl shadow-lg">
      <h1 className="text-5xl font-bold text-green-700 mb-9 text-center">🧩 Sudoku Game</h1>

      {/* Difficulty Selector */}
      <div className="mb-4 flex justify-center gap-4">
        {levels.map((level) => (
          <button
            key={level}
            className={`px-4 py-2 rounded font-semibold ${
              difficulty === level
                ? "bg-green-700 text-white"
                : "bg-green-200 text-green-900 hover:bg-green-300"
            }`}
            onClick={() => setDifficulty(level)}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
        <button
          onClick={handleReset}
          className="ml-4 px-4 py-2 rounded bg-yellow-500 text-white hover:bg-yellow-600"
          title="Reset puzzle"
        >
          Reset
        </button>
      </div>

      {/* Mistakes and GameOver */}
      <div className="mb-4 text-center font-semibold text-red-600">
        Mistakes left: {mistakes}
      </div>

      {gameOver && (
        <div className="mb-4 text-center text-xl font-bold text-red-700">
          Game Over! You lost.{" "}
          <button
            onClick={handleReset}
            className="ml-2 px-3 py-1 bg-green-700 text-white rounded hover:bg-green-800"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Board */}
      <div className="grid grid-cols-9 gap-[3px] border-4 border-green-600 rounded-lg bg-green-700">
        {board.map((row, r) =>
          row.map((cell, c) => {
            const isPrefilled = puzzles[difficulty].some((puzzle) =>
              puzzle[r][c] !== 0 && puzzles[difficulty].includes(board) ? puzzle[r][c] === board[r][c] : false
            );
            const cellValue = cell === 0 ? "" : cell.toString();

            const cellKey = `${r}-${c}`;
            const isCorrect = correctCells.has(cellKey);
            const isIncorrect = incorrectCells.has(cellKey);
            const isHighlighted = highlightCells.has(cellKey);

            const baseBg = isPrefilled
              ? "bg-green-100 text-green-800"
              : isIncorrect
              ? "bg-red-300 text-red-900"
              : isCorrect
              ? "bg-green-200 text-green-900"
              : "bg-white text-gray-800";

            const highlightBg = isHighlighted ? "ring-4 ring-yellow-300" : "";

            const borderClasses = [
              "border border-gray-300",
              (c + 1) % 3 === 0 && c !== 8 ? "border-r-4 border-green-800" : "",
              (r + 1) % 3 === 0 && r !== 8 ? "border-b-4 border-green-800" : "",
            ].join(" ");

            return (
              <input
                key={cellKey}
                className={`w-14 h-14 text-center text-2xl font-semibold ${baseBg} ${highlightBg} ${borderClasses} outline-none`}
                maxLength={1}
                value={cellValue}
                disabled={isPrefilled || gameOver}
                onChange={(e) => handleInput(r, c, e.target.value)}
                onClick={() => handleCellClick(r, c)}
                type="text"
                inputMode="numeric"
                pattern="[1-9]"
                spellCheck="false"
                autoComplete="off"
              />
            );
          })
        )}
      </div>

      {/* Check Win Button */}
      {!gameOver && (
        <button
          onClick={() => {
            if (checkWin()) alert("🎉 Congratulations! You solved the puzzle!");
            else alert("Keep going, some cells are incorrect or empty.");
          }}
          className="mt-4 w-full py-3 bg-green-700 text-white rounded font-semibold hover:bg-green-800 transition"
        >
          Check Solution
        </button>
      )}
    </div>
  );
};

export default SudokuGame;