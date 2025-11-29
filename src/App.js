import { useState, useEffect } from "react";
import Header from "./components/Header1";
import SearchBar from "./components/SearchBar";
import WordResult from "./components/WordResult";
import "./App.css";
import { useSelector } from "react-redux";

function App() {
  const [word, setWord] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const darkMode = useSelector((state) => state.theme.darkMode);
  const font = useSelector((state) => state.theme.font);

  useEffect(() => {
    document.body.className = font;
  }, [font]);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);



  useEffect(() => {
    if (!word) {
      setError("Please enter a word.");
      setData(null);
      return;
    }

    async function fetchWord() {
      try {
        const res = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );

        if (!res.ok) {
          setError("❌ Word not found.");
          setData(null);
          return;
        }

        const json = await res.json();

        if (!Array.isArray(json)) {
          setError("❌ Word not found.");
          setData(null);
          return;
        }

        setError("");
        setData(json[0]);

      } catch (err) {
        console.log("Error:", err);
        setError("⚠ Something went wrong. Try again.");
        setData(null);
      }
    }

    fetchWord();
  }, [word]);


  return (
    <div className="container">
      <Header />
      <SearchBar setWord={setWord} />

      {}
      {error && <p style={{ color: "red", marginTop: "20px" }}>{error}</p>}

      {}
      {!error && data && <WordResult data={data} />}
    </div>
  );
}

export default App;
