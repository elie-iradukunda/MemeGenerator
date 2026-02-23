import React, { useState } from "react";
import memesData from "../memesData";

export default function Main() {
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    randomImage: "http://i.imgflip.com/1bij.jpg" 
  });

  const [allMemes] = useState(memesData.data.memes);

  function getMemeImage() {
    const randomNumber = Math.floor(Math.random() * allMemes.length);
    const url = allMemes[randomNumber].url;
    setMeme(prevMeme => ({
      ...prevMeme,
      randomImage: url
    }));
  }

  function handleChange(event) {
    const {name, value} = event.target;
    setMeme(prevMeme => ({
      ...prevMeme,
      [name]: value
    }));
  }

  return (
    <main className="w-full max-w-[600px] px-8 py-10 flex flex-col gap-6 mx-auto bg-white shadow-xl mt-8 rounded-2xl">
      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col text-sm font-semibold text-gray-700">
          Top Text
          <input
            type="text"
            placeholder="One does not simply"
            name="topText"
            value={meme.topText}
            onChange={handleChange}
            className="mt-1 px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow transition-colors"
          />
        </label>

        <label className="flex flex-col text-sm font-semibold text-gray-700">
          Bottom Text
          <input
            type="text"
            placeholder="Walk into Mordor"
            name="bottomText"
            value={meme.bottomText}
            onChange={handleChange}
            className="mt-1 px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow transition-colors"
          />
        </label>
        
        <button 
          onClick={getMemeImage}
          className="col-span-2 text-white bg-gradient-to-r from-purple-700 to-indigo-600 hover:from-purple-800 hover:to-indigo-700 font-bold py-3 px-6 rounded-lg transition-all shadow-md active:scale-[0.98] active:shadow-inner text-base tracking-wide flex justify-center items-center gap-2 cursor-pointer mt-2"
        >
          Get a new meme image 🖼️
        </button>
      </div>

      <div className="relative flex justify-center w-full min-h-[400px] bg-gray-100 rounded-xl overflow-hidden shadow-inner group transition-all duration-300">
        <img 
          src={meme.randomImage} 
          alt="Meme template"
          className="w-full h-auto object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-between items-center py-6 pointer-events-none">
          <span 
            className="text-4xl text-white font-black uppercase text-center w-[90%] break-words"
            style={{ 
              fontFamily: 'Impact, sans-serif',
              textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 2px 0 #000, 2px 0 0 #000, 0 -2px 0 #000, -2px 0 0 #000, 2px 2px 5px rgba(0,0,0,0.5)'
            }}
          >
            {meme.topText}
          </span>
          <span 
            className="text-4xl text-white font-black uppercase text-center w-[90%] break-words"
            style={{ 
              fontFamily: 'Impact, sans-serif',
              textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 2px 0 #000, 2px 0 0 #000, 0 -2px 0 #000, -2px 0 0 #000, 2px 2px 5px rgba(0,0,0,0.5)'
            }}
          >
            {meme.bottomText}
          </span>
        </div>
      </div>
    </main>
  );
}
