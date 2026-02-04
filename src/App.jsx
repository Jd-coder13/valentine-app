import { useState, useEffect, useRef } from "react";
import "./App.css";

const finalMessage =
  "Nivu 💖\nOut of every universe, every lifetime, every version of me…\nI would still choose you.\n\nHappy Valentine’s Day.\n\n— JD (Pookie Baby) 😌";

function App() {
  const audioRef = useRef(null);

  const [accepted, setAccepted] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [noBecameYes, setNoBecameYes] = useState(false);

  const [noPos, setNoPos] = useState({
    x: window.innerWidth / 2 + 80,
    y: window.innerHeight / 2 + 40,
  });

  // Typewriter
  useEffect(() => {
    if (!accepted) return;
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(finalMessage.slice(0, i));
      i++;
      if (i > finalMessage.length) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [accepted]);

  function moveNo() {
    if (noBecameYes) return;

    setAttempts((prev) => {
      const next = prev + 1;

      if (next >= 7) {
        setNoBecameYes(true);
        return next;
      }

      const padding = 120;
      const maxX = window.innerWidth - padding;
      const maxY = window.innerHeight - padding;

      setNoPos({
        x: Math.random() * maxX,
        y: Math.random() * maxY,
      });

      return next;
    });
  }

  function fireConfetti() {
    const end = Date.now() + 3500;
    const interval = setInterval(() => {
      if (Date.now() > end) return clearInterval(interval);
      for (let i = 0; i < 6; i++) {
        const c = document.createElement("div");
        c.className = "confetti";
        c.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 3000);
      }
    }, 150);
  }

  function handleYes() {
    fireConfetti();
    setAccepted(true);

    if (audioRef.current) {
      audioRef.current.volume = 0.25;
      audioRef.current.play();
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_45b6c3a70b.mp3"
        loop
      />

      {!accepted && (
        <>
          <div className="card">
            <h1>Will you be my Valentine, Nivu? 💖</h1>

            <button className="yes" onClick={handleYes}>
              YES 💕
            </button>
          </div>

          <button
            className={`no ${noBecameYes ? "turned-yes" : ""}`}
            style={{
              left: noPos.x,
              top: noPos.y,
            }}
            onPointerEnter={moveNo}
            onPointerDown={moveNo}
            onClick={noBecameYes ? handleYes : undefined}
          >
            {noBecameYes ? "YES 💕" : "NO 💔"}
          </button>
        </>
      )}

      {accepted && (
        <div className="card final">
          <div className="bouquet">💐</div>
          <pre className="typewriter">{typedText}</pre>
        </div>
      )}
    </>
  );
}

export default App;
