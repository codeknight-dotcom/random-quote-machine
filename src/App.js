import React, { useState, useEffect } from 'react';

const quotes = [
  {
    text: "Life isn’t about getting and having, it’s about giving and being.",
    author: "Kevin Kruse"
  },
  {
    text: "Whatever the mind of man can conceive and believe, it can achieve.",
    author: "Napoleon Hill"
  },
  {
    text: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein"
  },
  {
    text: "I attribute my success to this: I never gave or took any excuse.",
    author: "Florence Nightingale"
  },
  {
    text: "You miss 100% of the shots you don’t take.",
    author: "Wayne Gretzky"
  }
  // Add more quotes here if you want
];

function App() {
  const [quote, setQuote] = useState({text: '', author: ''});

  // Function to get a random quote
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  // Get a random quote when component mounts
  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <div
      id="quote-box"
      style={{
        maxWidth: "600px",
        margin: "100px auto",
        padding: "20px",
        border: "2px solid #333",
        borderRadius: "10px",
        textAlign: "center",
        fontFamily: "'Arial', sans-serif"
      }}
    >
      <p id="text" style={{ fontSize: "1.5rem" }}>"{quote.text}"</p>
      <p id="author" style={{ fontSize: "1.2rem", marginTop: "10px" }}>- {quote.author}</p>

      <button
        id="new-quote"
        onClick={getRandomQuote}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "1rem",
          cursor: "pointer",
          borderRadius: "5px"
        }}
      >
        New Quote
      </button>

      <a
        id="tweet-quote"
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('"' + quote.text + '" - ' + quote.author)}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          marginLeft: "15px",
          marginTop: "20px",
          fontSize: "1rem",
          textDecoration: "none",
          color: "#1DA1F2"
        }}
        title="Tweet this quote!"
      >
        Tweet Quote
      </a>
    </div>
  );
}

export default App;
