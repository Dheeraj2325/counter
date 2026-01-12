import React, { useState } from "react";

const App = () => {
  const [num, setNum] = useState(0);

  const increased = () => setNum(num + 1);
  const decreased = () => setNum(num - 1);
  const jumpBy5 = () => setNum(num + 5);
  const reset = () => setNum(0);

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-gradient-to-br from-black via-slate-900 to-indigo-950 p-4">

      {/* Glass Card */}
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl
                      bg-white/5 backdrop-blur-md
                      border border-cyan-500/20
                      shadow-[0_0_80px_rgba(34,211,238,0.4)]
                      flex flex-col items-center gap-6 sm:gap-8">

        {/* Number */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold
                       bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-500
                       text-transparent bg-clip-text drop-shadow-xl
                       transition-all duration-300 ease-in-out transform hover:scale-105">
          {num}
        </h1>

        <p className="text-center text-gray-400 tracking-widest uppercase
                      text-sm sm:text-base">
          Neon Counter
        </p>

        {/* Buttons Container */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-4">
          
          {/* Increase */}
          <button
            onClick={increased}
            className="px-6 py-3 rounded-xl font-bold text-lg
                       bg-gradient-to-r from-emerald-400 to-cyan-500
                       text-black shadow-lg shadow-cyan-500/50
                       hover:scale-110 hover:shadow-cyan-400/90
                       transition-all duration-300"
          >
            ▲ Increase
          </button>

          {/* Decrease */}
          <button
            onClick={decreased}
            className="px-6 py-3 rounded-xl font-bold text-lg
                       bg-gradient-to-r from-pink-500 to-purple-600
                       text-white shadow-lg shadow-purple-500/50
                       hover:scale-110 hover:shadow-purple-400/90
                       transition-all duration-300"
          >
            ▼ Decrease
          </button>

          {/* Jump by 5 */}
          <button
            onClick={jumpBy5}
            className="px-6 py-3 rounded-xl font-bold text-lg
                       bg-gradient-to-r from-yellow-400 via-red-400 to-pink-500
                       text-black shadow-lg shadow-yellow-500/50
                       hover:scale-110 hover:shadow-yellow-400/90
                       transition-all duration-300"
          >
            ▲ Jump +5
          </button>

          {/* Reset */}
          <button
            onClick={reset}
            className="px-6 py-3 rounded-xl font-bold text-lg
                       bg-gradient-to-r from-gray-500 to-gray-700
                       text-white shadow-lg shadow-gray-600/50
                       hover:scale-110 hover:shadow-gray-400/90
                       transition-all duration-300"
          >
            ⟳ Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
