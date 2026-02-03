import "./App.css";
import { useState } from "react";
import HeartRain from "./HeartRain";

function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 14;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoResponseText = () => {
    const phrases = [
      "So you hate me",
      "Are you sure?",
      "Are you really sure?",
      "You really hate me :(",
      "Im going to blow my shi shoomve off",
      "Gonna paint my ceiling red",
      "Screw my fat chungus life",
      "You hate me and want me to die",
      "Im going to wither away",
      "Im going to cry",
    ];

    return phrases[Math.floor(Math.random() * phrases.length)];
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-pink-100">
      <HeartRain count={28} />
      <div className="relative bg-pink-300 rounded-lg p-12 shadow-lg max-w-md w-full text-center">
        {yesPressed ? (
          <>
            <button
              onClick={() => {
                setYesPressed(false);
                setNoCount(0);
              }}
              aria-label="Go back"
              className="absolute left-4 top-4 text-2xl"
            >
              ←
            </button>
            <img
              className="block mx-auto h-[200px]"
              src="https://media1.tenor.com/m/o_5RQarGvJ0AAAAd/kiss.gif"
            />
            <div className="text-4xl font-bold my-4">Yayy!</div>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                setYesPressed(false);
                setNoCount(0);
              }}
              aria-label="Go back"
              className="absolute left-4 top-4 text-2xl"
            >
              ←
            </button>
            <img
              className="block h-[200px] mx-auto"
              src="https://media.tenor.com/ke7Tc79govIAAAAi/rizz.gif"
            />
            <h1 className="text-4xl my-4">Will you be my Valentine?</h1>

            <div>
              <button
                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mr-4"
                onClick={() => setYesPressed(true)}
                style={{ fontSize: yesButtonSize }}
              >
                Yes
              </button>
              <button
                onClick={() => handleNoClick()}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                {noCount === 0 ? "No" : getNoResponseText()}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
