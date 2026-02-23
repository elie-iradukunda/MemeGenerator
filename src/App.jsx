import React from "react";
import Main from "./components/Main";

function App() {
  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col items-center">
      <header className="w-full bg-gradient-to-r from-purple-800 to-indigo-700 p-6 shadow-md flex items-center justify-between text-white drop-shadow-sm">
        <div className="flex items-center gap-3">
          <img 
            src="https://upload.wikimedia.org/wikipedia/en/9/9a/Trollface_non-free.png" 
            alt="Troll face" 
            className="w-10 h-10 object-contain drop-shadow" 
          />
          <h1 className="text-2xl font-bold tracking-tight">Meme Generator</h1>
        </div>
        <h3 className="text-sm font-medium text-purple-200">React Course - Project 3</h3>
      </header>
      <Main />
    </div>
  );
}

export default App;
