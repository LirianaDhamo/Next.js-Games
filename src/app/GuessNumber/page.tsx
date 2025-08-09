"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [maxLimit, setMaxLimit] = useState(20); // default max limit
  const [target, setTarget] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Initialize or reset game with current maxLimit
  useEffect(() => {
    resetGame();
  }, [maxLimit]);

  function resetGame() {
    const randomNum = Math.floor(Math.random() * maxLimit) + 1;
    setTarget(randomNum);
    setGuess("");
    setMessage(`Guess a number between 1 and ${maxLimit}`);
    setScore(0);
    setGameOver(false);
  }

  function handleGuess() {
    const numGuess = Number(guess);
    if (!numGuess || numGuess < 1 || numGuess > maxLimit) {
      setMessage(`Please enter a valid number between 1 and ${maxLimit}`);
      return;
    }
    setScore(score + 1);

    if (numGuess === target) {
      setMessage(`🎉 Correct! The number was ${target}. You took ${score + 1} guesses.`);
      setGameOver(true);
    } else if (numGuess > target) {
      setMessage("Too high! Try again.");
    } else {
      setMessage("Too low! Try again.");
    }
  }

  // Handle maxLimit input change
  function handleLimitChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = Number(e.target.value);
    if (val >= 1) {
      setMaxLimit(val);
    } else {
      setMaxLimit(1); // minimum 1
    }
  }

  return (
    <div className="px-6 py-20 flex flex-col items-center font-[Poppins] text-gray-800">
        <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-3xl shadow-xl p-10 max-w-md w-full text-pink-800 font-[Poppins]">
          <h1 className="text-3xl font-semibold mb-6 text-center drop-shadow-sm">
            🎮 Guess the Number 🎲
          </h1>

        <label className="block mb-6 font-semibold text-pink-700">
          Set Maximum Number Limit:
          <input
            type="number"
            min={1}
            value={maxLimit}
            onChange={handleLimitChange}
            disabled={!gameOver && score > 0} // disable if game started
            className="border border-pink-300 rounded p-2 ml-3 w-24 text-pink-700 font-medium focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          />
        </label>

        <p className="mb-6 text-center text-lg font-medium">{message}</p>

        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          disabled={gameOver}
          placeholder={`Enter your guess (1 - ${maxLimit})`}
          className="border border-pink-300 p-3 rounded w-full mb-6 text-pink-700 font-medium placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          min={1}
          max={maxLimit}
        />

        <div className="flex justify-center gap-4">
          <button
            onClick={handleGuess}
            disabled={gameOver}
            className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Guess
          </button>

          {gameOver && (
            <button
              onClick={resetGame}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition"
            >
              Play Again
            </button>
          )}
        </div>

        <p className="mt-6 text-center font-medium">
          Guesses taken: <span className="text-pink-700">{score}</span>
        </p>

        {!gameOver && score > 0 && (
          <p className="text-sm text-pink-600 mt-3 text-center italic">
            * You can&apos;t change the limit while a game is in progress.
          </p>
        )}
      </div>
    </div>
  );
}
