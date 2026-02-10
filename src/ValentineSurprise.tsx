import { useState } from "react";
import "./ValentineSurprise.css";
import FloatingHearts from "./FloatingHearts";

const ValentineSurprise = () => {
  const [yes, setYes] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const moveNo = () => {
    const maxX = window.innerWidth / 2 - 100;
    const maxY = window.innerHeight / 2 - 100;

    const x = Math.random() * maxX * 2 - maxX;
    const y = Math.random() * maxY * 2 - maxY;

    setPosition({ x, y });
  };

  return (
    <div className="container">
        <FloatingHearts />
      {!yes ? (
        <>
          <h1>💘Adhuu.. Will you be my Valentine?</h1>

          <div className="buttons">
            <button className="yes" onClick={() => setYes(true)}>
              Yes 💖
            </button>

            <button
              className="no"
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`
              }}
              onMouseEnter={moveNo}
              onTouchStart={moveNo}   // 👈 mobile support
            >
              No 😜
            </button>
          </div>
        </>
      ) : (
        <div>
        <h1 className="success">Yayyy!! 💕🥰</h1>
        <h2 className="success">Happy Valentines Day🥰</h2>
        </div>
      )}
    </div>
  );
};

export default ValentineSurprise;
