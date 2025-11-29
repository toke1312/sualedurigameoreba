import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WordResult from "./components/WordResult";
import "./App.css";
import { useForm } from "react-hook-form";

function App() {
  const [word, setWord] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    if (word === "") return;

    async function fetchWord() {
      try {
        const res = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );
        const json = await res.json();

        setData(json[0]);
      } catch (err) {
        console.log("Error:", err);
      }
    }

    fetchWord();
  }, [word]);

  return (
    <div className="container">
      <Header />
      <SearchBar setWord={setWord} />

      {}
      {data && <WordResult data={data} />}
    </div>
  );
}

export default App;
