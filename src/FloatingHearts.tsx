import "./FloatingHearts.css";

const FloatingHearts = () => {
  const emojis = ["💖", "💕", "❤️", "💘", "💞"];

  return (
    <div className="floating-container">
      {Array.from({ length: 25 }).map((_, i) => (
        <span
          key={i}
          className="floating-emoji"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${10 + Math.random() * 10}s`,
            fontSize: `${18 + Math.random() * 30}px`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          {emojis[Math.floor(Math.random() * emojis.length)]}
        </span>
      ))}
    </div>
  );
};

export default FloatingHearts;
