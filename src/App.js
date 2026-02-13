import React, { useState } from "react";
import "./App.css";

function App() {
  const [position, setPosition] = useState({ top: "50%", left: "60%" });
  const [answer, setAnswer] = useState(null);

  const moveButton = () => {
    const randomTop = Math.random() * 80;
    const randomLeft = Math.random() * 80;

    setPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });
  };

  return (
    <div className="container">
      {!answer ? (
        <>
          <h1>❤️ Will you be my Valentine? ❤️</h1>

          <div className="btn-container">
            <button onClick={() => setAnswer("Yes")} className="yes-button">
              <svg
                class="empty"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="32"
                height="32"
              >
                <path fill="none" d="M0 0H24V24H0z"></path>
                <path d="M16.5 3C19.538 3 22 5.5 22 9c0 7-7.5 11-10 12.5C9.5 20 2 16 2 9c0-3.5 2.5-6 5.5-6C9.36 3 11 4 12 5c1-1 2.64-2 4.5-2zm-3.566 15.604c.881-.556 1.676-1.109 2.42-1.701C18.335 14.533 20 11.943 20 9c0-2.36-1.537-4-3.5-4-1.076 0-2.24.57-3.086 1.414L12 7.828l-1.414-1.414C9.74 5.57 8.576 5 7.5 5 5.56 5 4 6.656 4 9c0 2.944 1.666 5.533 4.645 7.903.745.592 1.54 1.145 2.421 1.7.299.189.595.37.934.572.339-.202.635-.383.934-.571z"></path>
              </svg>
              <svg
                class="filled"
                height="32"
                width="32"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M0 0H24V24H0z" fill="none"></path>
                <path d="M16.5 3C19.538 3 22 5.5 22 9c0 7-7.5 11-10 12.5C9.5 20 2 16 2 9c0-3.5 2.5-6 5.5-6C9.36 3 11 4 12 5c1-1 2.64-2 4.5-2z"></path>
              </svg>
              YES🙈
            </button>

            <button
              className="no-btn"
              style={{ top: position.top, left: position.left }}
              onMouseEnter={moveButton}
            >
              No👊
            </button>
          </div>
        </>
      ) : (
        <div className="yes-container">
          <h2 className="yes-title">Yayyy! You said YES! 🥰🎉</h2>
          <p className="yes-message">
            {`
                if (herAnswer === "YES")
                  console.log("She said YES ❤️"); 
              `}
            <br />
            {`if (you === mine) {
                    worries = 0;
                    smiles = ∞;
                    love = forever;
                 }
                 `}
          </p>
          <p className="yes-message">
            Congratulations Sony! Yay! She said YES This moment just became a
            beautiful memory
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
