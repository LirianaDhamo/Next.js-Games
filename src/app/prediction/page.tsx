"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [inputVal, setInputVal] = useState("");
  const { push } = useRouter();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (inputVal.trim()) {
      push(`/prediction/${inputVal.trim()}`);
    }
  };

  return (
    <div className="px-6 py-20 flex flex-col items-center font-[Poppins] text-gray-800">
      <div className="bg-white bg-opacity-80 backdrop-blur-md shadow-xl rounded-3xl p-10 max-w-md w-full mb-200">
        <h1 className="text-3xl font-semibold mb-8 text-pink-600 text-center tracking-wide drop-shadow-sm">
          🎮 Enter Your Name 🎲
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            placeholder="Type Your Name"
            value={inputVal}
            className="w-full px-5 py-3 border border-pink-300 rounded-lg text-pink-800 font-medium placeholder-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            onChange={(e) => setInputVal(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-full shadow-lg transition duration-200"
          >
            Predict Data
          </button>
        </form>
      </div>
    </div>
  );
}