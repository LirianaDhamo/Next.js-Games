"use client";

import { useEffect, useState } from "react";

const baseEmojis = [
  "🍕", "🐶", "🚀", "🎮", "🌟", "🍎", "🚗", "⚽️", "🎵", "🌈", "🐱", "🍉", "🎲",
];

export default function Page() {
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(3);

  // Calculate total cards and force even number if odd
  let totalCards = rows * cols;
  if (totalCards % 2 !== 0) {
    totalCards += 1; // force even by adding one card
  }
  const pairsCount = totalCards / 2;

  const [shuffled, setShuffled] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    resetGame();
  }, [rows, cols]);

  function resetGame() {
    const selectedEmojis = baseEmojis.slice(0, pairsCount);
    const cards = [...selectedEmojis, ...selectedEmojis];

    // If original totalCards was odd, remove one card from the array to fit layout?
    // Actually, keep the forced even cards count for gameplay; the extra card won't break grid layout.

    // Shuffle cards
    const shuffledCards = cards.sort(() => Math.random() - 0.5);
    setShuffled(shuffledCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }

  function handleFlip(index) {
    if (flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [i, j] = newFlipped;
      if (shuffled[i] === shuffled[j]) {
        setMatched([...matched, i, j]);
      }
      setTimeout(() => setFlipped([]), 1000);
    }
  }

  const gridOptions = [
    { rows: 3, cols: 3 },
    { rows: 3, cols: 4 },
    { rows: 4, cols: 4 },
    { rows: 2, cols: 5 },
    { rows: 4, cols: 5 },
  ];

  return (
      <div className="px-6 py-20 flex flex-col items-center font-[Poppins] text-gray-800">
      <h1 className="text-3xl font-bold text-purple-700 mb-4">🧠 Memory Match</h1>

      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {gridOptions.map(({ rows: r, cols: c }) => (
          <button
            key={`${r}x${c}`}
            onClick={() => {
              setRows(r);
              setCols(c);
            }}
            className={`px-3 py-1 rounded-full font-semibold border ${
              rows === r && cols === c
                ? "bg-purple-600 text-white border-purple-600"
                : "bg-white text-purple-700 border-purple-400 hover:bg-purple-200"
            } transition`}
          >
            {r} × {c}
          </button>
        ))}
      </div>

      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          width: cols * 90 + "px",
        }}
      >
        {shuffled.map((emoji, index) => (
          <button
            key={index}
            onClick={() => handleFlip(index)}
            className={`w-20 h-20 text-2xl rounded-xl shadow-lg transition bg-white ${
              flipped.includes(index) || matched.includes(index)
                ? "text-black"
                : "text-transparent"
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <p className="mt-6 text-purple-700 font-semibold">Moves: {moves}</p>

      {matched.length === shuffled.length && shuffled.length > 0 && (
        <div className="mt-4 text-center">
          <p className="text-green-600 font-bold text-lg">🎉 You Win!</p>
          <button
            onClick={resetGame}
            className="mt-2 bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}