function WordResult({ data, audioUrl }) {
  <button onClick={() => new Audio(audioUrl).play()}>
  🔊
</button>

  return (
    <div className="word-container">
      <div className="title-block">
        <h1>{data.word}</h1>
        <p className="phonetic">{data.phonetic}</p>
        <button className="audio-btn" >▶</button>
      </div>

      {data.meanings?.map((m, index) => (
        <div key={index} className="meaning-box">

          <h3>{m.partOfSpeech}</h3>

          <ul>
            {m.definitions.map((d, i) => (
              
              <li key={i}>{d.definition}</li>
            ))}
          </ul>
        </div>
      ))}

      
    </div>
  );
}

export default WordResult;
