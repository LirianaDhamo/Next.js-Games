"use client";

import React, { useState } from "react";

const WORDS = [
  "react",
  "computer",
  "hangman",
  "typescript",
  "javascript",
  "programming",
  "openai",
  "challenge",
  "puzzle",
  "interface",
];

type Mode = "vsComputer" | "playerVsPlayer";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");

// Hangman parts in SVG, adjusted positions so figure fits nicely inside gallows
const hangmanParts = [
  // Head (circle)
  <circle key="head" cx="70" cy="45" r="15" stroke="black" strokeWidth="3" fill="none" />,
  // Body (line)
  <line key="body" x1="70" y1="60" x2="70" y2="110" stroke="black" strokeWidth="3" />,
  // Left arm
  <line key="leftArm" x1="70" y1="75" x2="45" y2="95" stroke="black" strokeWidth="3" />,
  // Right arm
  <line key="rightArm" x1="70" y1="75" x2="95" y2="95" stroke="black" strokeWidth="3" />,
  // Left leg
  <line key="leftLeg" x1="70" y1="110" x2="50" y2="140" stroke="black" strokeWidth="3" />,
  // Right leg
  <line key="rightLeg" x1="70" y1="110" x2="90" y2="140" stroke="black" strokeWidth="3" />,
];

const HangmanGame: React.FC = () => {
  const [mode, setMode] = useState<Mode | null>(null);
  const [secretWord, setSecretWord] = useState("");
  const [maskedWord, setMaskedWord] = useState("");
  const [guesses, setGuesses] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const maxMistakes = 6;
  const [inputWord, setInputWord] = useState("");
  const [showPlayerWordInput, setShowPlayerWordInput] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<"player" | "computer" | null>(null);

  // Mask the secret word: show guessed letters, hide others
  const getMaskedWord = (word: string, guessed: string[]) => {
    return word
      .split("")
      .map((ch) => (guessed.includes(ch.toLowerCase()) ? ch.toUpperCase() : "_"))
      .join(" ");
  };

  // Start game with computer chosen word
  const startVsComputer = () => {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)].toLowerCase();
    setMode("vsComputer");
    setSecretWord(randomWord);
    setGuesses([]);
    setMistakes(0);
    setGameOver(false);
    setWinner(null);
    setMaskedWord(getMaskedWord(randomWord, []));
    setShowPlayerWordInput(false);
  };

  // Show input when player vs player is clicked
  const onPlayerVsPlayerClick = () => {
    setShowPlayerWordInput(true);
    setMode(null); // Wait for input before starting game
  };

  // Start player vs player game after word input
  const startPlayerVsPlayer = () => {
    if (!inputWord || !/^[a-zA-Z]+$/.test(inputWord)) {
      alert("Please enter a valid word (letters only).");
      return;
    }
    const word = inputWord.toLowerCase();
    setMode("playerVsPlayer");
    setSecretWord(word);
    setGuesses([]);
    setMistakes(0);
    setGameOver(false);
    setWinner(null);
    setMaskedWord(getMaskedWord(word, []));
    setInputWord("");
    setShowPlayerWordInput(false);
  };

  // Handle guess of a letter
  const handleGuess = (letter: string) => {
    if (gameOver) return;
    letter = letter.toLowerCase();
    if (guesses.includes(letter)) return; // already guessed

    setGuesses((prev) => [...prev, letter]);

    if (!secretWord.includes(letter)) {
      setMistakes((prev) => {
        const newMistakes = prev + 1;
        if (newMistakes >= maxMistakes) {
          setGameOver(true);
          setWinner("computer"); // computer wins if user fails
        }
        return newMistakes;
      });
    } else {
      // update masked word with newly guessed letter
      const newMasked = getMaskedWord(secretWord, [...guesses, letter]);
      setMaskedWord(newMasked);
      if (!newMasked.includes("_")) {
        setGameOver(true);
        setWinner("player"); // player wins if no underscores remain
      }
    }
  };

  // Restart everything
  const resetGame = () => {
    setMode(null);
    setSecretWord("");
    setMaskedWord("");
    setGuesses([]);
    setMistakes(0);
    setGameOver(false);
    setWinner(null);
    setInputWord("");
    setShowPlayerWordInput(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-300 flex flex-col items-center justify-center p-6 font-sans text-center">
      <h1 className="text-5xl font-extrabold mb-8 text-purple-700 drop-shadow-md">
        🎯 Hangman Game
      </h1>

      {/* Mode Selection Menu */}
      {!mode && !showPlayerWordInput && (
        <div className="grid grid-cols-2 gap-10 w-full max-w-md bg-white/90 rounded-xl shadow-lg p-8">
          <button
            onClick={startVsComputer}
            className="py-4 px-6 bg-green-400 hover:bg-green-500 text-white rounded-xl font-semibold text-xl shadow-md transition"
            aria-label="Start Vs Computer"
          >
            Vs Computer
          </button>

          <button
            onClick={onPlayerVsPlayerClick}
            className="py-4 px-6 bg-pink-400 hover:bg-pink-500 text-white rounded-xl font-semibold text-xl shadow-md transition"
            aria-label="Player vs Player"
          >
            Player vs Player
          </button>
        </div>
      )}

      {/* Player vs Player word input */}
      {showPlayerWordInput && (
        <div className="bg-white/90 rounded-xl shadow-lg p-6 max-w-md w-full mb-8">
          <input
            type="password"
            autoComplete="off"
            placeholder="Enter word for Player 2"
            value={inputWord}
            onChange={(e) => setInputWord(e.target.value)}
            className="w-full px-4 py-3 border-2 border-purple-400 rounded-lg text-lg text-center focus:outline-none focus:ring-4 focus:ring-purple-300 mb-4"
            aria-label="Enter word for Player 2"
          />
          <div className="flex justify-center gap-4">
            <button
              onClick={startPlayerVsPlayer}
              className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition"
            >
              Start Game
            </button>
            <button
              onClick={() => {
                setShowPlayerWordInput(false);
                setInputWord("");
              }}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg shadow-md transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Game screen */}
      {mode && (
        <>
          {/* Hangman SVG */}
          <div className="mx-auto mb-8" style={{ width: 160, height: 200 }}>
            <svg viewBox="0 0 140 160" className="mx-auto stroke-black stroke-2">
              {/* Gallows */}
              <line x1="20" y1="150" x2="120" y2="150" strokeWidth="5" />
              <line x1="40" y1="150" x2="40" y2="20" strokeWidth="5" />
              <line x1="40" y1="20" x2="90" y2="20" strokeWidth="5" />
              <line x1="90" y1="20" x2="90" y2="40" strokeWidth="5" />
              {/* Hangman parts */}
              {mistakes > 0 && hangmanParts[0]}
              {mistakes > 1 && hangmanParts[1]}
              {mistakes > 2 && hangmanParts[2]}
              {mistakes > 3 && hangmanParts[3]}
              {mistakes > 4 && hangmanParts[4]}
              {mistakes > 5 && hangmanParts[5]}
            </svg>
          </div>

          {/* Word display */}
          <div className="text-4xl tracking-widest select-none text-purple-900 mb-6 font-bold">
            {maskedWord}
          </div>

          {/* Mistakes counter */}
          <div className="mb-6 text-lg font-semibold text-red-600">
            Mistakes: {mistakes} / {maxMistakes}
          </div>

          {/* Letters keyboard */}
          <div className="grid grid-cols-7 gap-3 justify-center max-w-xs mx-auto mb-8">
            {ALPHABET.map((letter) => {
              const disabled = guesses.includes(letter) || gameOver;
              const correct = secretWord.includes(letter);
              const bgClass = disabled
                ? correct
                  ? "bg-green-400 cursor-not-allowed"
                  : "bg-red-400 cursor-not-allowed"
                : "bg-purple-300 hover:bg-purple-400 cursor-pointer";

              return (
                <button
                  key={letter}
                  disabled={disabled}
                  onClick={() => handleGuess(letter)}
                  className={`py-2 px-3 rounded font-semibold text-lg transition ${bgClass}`}
                  aria-label={`Guess letter ${letter.toUpperCase()}`}
                >
                  {letter.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Game result */}
          {gameOver && (
            <div className="mt-6 text-xl font-bold">
              {winner === "player" ? (
                <span className="text-green-700">
                  🎉 You Win! The word was {'"'}
                  {secretWord.toUpperCase()}
                  {'"'}
                </span>
              ) : (
                <span className="text-red-700">
                  😞 You Lost! The word was {'"'}
                  {secretWord.toUpperCase()}
                  {'"'}
                </span>
              )}
              <div className="mt-4">
                <button
                  onClick={resetGame}
                  className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-md"
                >
                  Play Again
                </button>
              </div>
            </div>
          )}

          {/* Back to menu */}
          <div className="mt-10">
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition shadow-md"
            >
              Back to Menu
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default HangmanGame;