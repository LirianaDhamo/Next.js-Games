import Link from "next/link";

export default function Home() {
  const games = [
    {
      name: "Prediction 🎯",
      description: "Predict age 👶 and country 🌍 by name",
      path: "/prediction",
    },
    {
      name: "GuessNumber 🔢",
      description: "Score tracks how many guesses 🎲 you take",
      path: "/GuessNumber",
    },
    {
      name: "Memory 🔍",
      description: "Match pairs 🔄 to win 🏆",
      path: "/Memory",
    },
    {
      name: "Jump 🚀",
      description: "Dodge falling blocks ⬇️, survive as long as you can! ⏳",
      path: "/Jump",
    },
    {
      name: "Snake 🐉",
      description: "Play the classic Snake game 🍒",
      path: "/Snake",
    },
    {
      name: "Sudoku 🧮",
      description: "Solve the number puzzle 🔢",
      path: "/Sudoku",
    },
    {
      name: "Hangman 🕵️‍♂️",
      description: "Guess the hidden word 📝 before it's too late! ⏰",
      path: "/Hangman",
    },
    {
      name: "TargetGame 🕵️‍♂️",
      description: "Guess the hidden word 📝 before it's too late! ⏰",
      path: "/TargetGame",
    },
    {
      name: "Mineswee per Game 🕵️‍♂️",
      description: "Guess the hidden word 📝 before it's too late! ⏰",
      path: "/MinesweeperGame",
    },
    {
      name: "QuickMath 🕵️‍♂️",
      description: "Guess the hidden word 📝 before it's too late! ⏰",
      path: "/Quick-math",
    },
    {
      name: "Pac-man 🕵️‍♂️",
      description: "Guess the hidden word 📝 before it's too late! ⏰",
      path: "/Pac-Man",
    },
    // Add other games here
  ];

    return (
    <div className="px-6 py-20 flex flex-col items-center font-[Poppins] text-gray-800">
      <h1 className="text-3xl sm:text-4xl font-semibold text-center text-purple-700 mb-12 tracking-wide drop-shadow-sm">
        🎮 PlayTime 🎲
      </h1>
      <ul className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {games.map((game) => (
          <li
            key={game.path}
            className="rounded-3xl p-8 border-2 border-pink-400 shadow-lg hover:shadow-pink-400/60 transition-all duration-300 transform hover:-translate-y-1"
          >
            <h2 className="text-4xl font-bold text-pink-600 mb-4">
              {game.name}
            </h2>
            <p className="text-lg text-gray-700 font-medium mb-8">{game.description}</p>
            <Link
              href={game.path}
              className="inline-block bg-pink-500 hover:bg-pink-600 text-white text-lg font-semibold py-3 px-7 rounded-full shadow-md transition"
            >
              Play Now 🎲
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}  