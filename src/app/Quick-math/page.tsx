"use client";

import { useEffect, useState } from "react";

// Types
type Problem = {
  question: string;
  answer: number;
};

type Difficulty = "easy" | "medium" | "hard";
type TimeLevel = 15 | 30 | 60;

// Generate a problem based on difficulty
const generateProblem = (difficulty: Difficulty): Problem => {
  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;

  let operators: string[];
  switch (difficulty) {
    case "easy":
      operators = ["+", "-"];
      break;
    case "medium":
      operators = ["+", "-", "*"];
      break;
    case "hard":
      operators = ["+", "-", "*", "/"];
      break;
    default:
      operators = ["+", "-"];
  }

  const operator = operators[Math.floor(Math.random() * operators.length)];
  let question = "";
  let answer = 0;

  if (operator === "/") {
    const dividend = a * b;
    question = `${dividend} / ${b}`;
    answer = dividend / b;
  } else {
    question = `${a} ${operator} ${b}`;
    answer = Math.floor(new Function(`return ${question}`)());
  }

  return { question, answer };
};

export default function MathGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [timeLevel, setTimeLevel] = useState<TimeLevel>(15);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [score, setScore] = useState(0);
  const [input, setInput] = useState("");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (gameStarted) setProblem(generateProblem(difficulty));
  }, [difficulty, gameStarted]);

  useEffect(() => {
    if (!gameStarted || gameOver) return;
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setGameOver(true);
    }
  }, [timeLeft, gameOver, gameStarted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (problem && parseInt(input) === problem.answer) {
      setScore((prev) => prev + 1);
    }
    setInput("");
    setProblem(generateProblem(difficulty));
  };

  const handleStart = () => {
    setScore(0);
    setInput("");
    setGameOver(false);
    setTimeLeft(timeLevel);
    setGameStarted(true);
    setProblem(generateProblem(difficulty));
  };

  return (
    <div className="px-6 py-20 font-[Poppins] text-gray-800  bg-gradient-to-tr from-yellow-100 to-red-200 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-red-600 mb-8">🧠 Math Challenge</h1>

      <div className="bg-white p-8 rounded shadow-lg text-center w-full max-w-md">
        {/* Difficulty Buttons */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold text-gray-700">Select Difficulty:</label>
          <div className="flex gap-2 justify-center">
            {(["easy", "medium", "hard"] as Difficulty[]).map((level) => (
              <button
                key={level}
                className={`px-4 py-2 rounded border font-medium transition ${
                  difficulty === level ? "bg-red-600 text-white" : "bg-white text-gray-700 border-gray-300 hover:bg-red-100"
                }`}
                onClick={() => setDifficulty(level)}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Time Buttons */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold text-gray-700">Select Time Limit:</label>
          <div className="flex gap-2 justify-center">
            {[15, 30, 60].map((val) => (
              <button
                key={val}
                className={`px-4 py-2 rounded border font-medium transition ${
                  timeLevel === val ? "bg-red-600 text-white" : "bg-white text-gray-700 border-gray-300 hover:bg-red-100"
                }`}
                onClick={() => setTimeLevel(val as TimeLevel)}
              >
                {val}s
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleStart}
          className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 mb-6 font-semibold"
        >
          Start Game
        </button>

        {/* Game Section */}
        {gameStarted && problem ? (
          !gameOver ? (
            <>
              <p className="text-gray-700 mb-4 text-lg">⏱️ Time Left: {timeLeft}s</p>
              <p className="text-gray-800 text-xl font-semibold mb-4">🔢 {problem.question}</p>
              <form onSubmit={handleSubmit}>
                <input
                  type="number"
                  className="border border-gray-300 rounded px-4 py-2 w-full text-center text-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-400"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-red-600 text-white px-4 py-2 rounded w-full hover:bg-red-700 font-semibold"
                >
                  Submit
                </button>
              </form>
              <p className="mt-4 text-gray-700">✅ Score: {score}</p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-red-500 mb-3">⏱️ Time is Up!</h2>
              <p className="mb-4 text-lg">
                You solved <span className="font-semibold">{score}</span> correctly!
              </p>
              <button
                onClick={handleStart}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-full font-semibold"
              >
                Play Again
              </button>
            </>
          )
        ) : (
          <p className="text-gray-500">Click &#34;Start Game&#34; to begin!</p>
        )}
      </div>
    </div>
  );
}
