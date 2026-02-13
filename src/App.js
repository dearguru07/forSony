import React, { useState } from "react";
import "./App.css";

function App() {
  const [position, setPosition] = useState({ top: 80, left: 120 });
  const [answer, setAnswer] = useState(false);

  const moveButton = () => {
    const box = document.querySelector(".button-box");
    const boxRect = box.getBoundingClientRect();

    const randomTop = Math.random() * (boxRect.height - 50);
    const randomLeft = Math.random() * (boxRect.width - 80);

    setPosition({
      top: randomTop,
      left: randomLeft,
    });
  };

  return (
    <div className="container">
      {!answer ? (
        <div className="button-box">
          <button className="yes-btn" onClick={() => setAnswer(true)}>
            Yes 💖
          </button>

          <button
            className="no-btn"
            style={{
              top: position.top,
              left: position.left,
            }}
            onMouseEnter={moveButton} // Desktop
            onTouchStart={moveButton} // Mobile
          >
            No 😅
          </button>
        </div>
      ) : (
        <div className="yes-container">
          <h2>Yayyy! You said YES! 🥰🎉</h2>
        </div>
      )}
    </div>
  );
}

export default App;
