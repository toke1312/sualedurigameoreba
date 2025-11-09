import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [show, setShow] = useState(true);

  return (
    <div>
      <h2>შეიყვანე სახელი და გვარი</h2>

      <input
        type="text"
        placeholder="სახელი"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="გვარი"
        value={surname}
        onChange={(e) => setSurname(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setShow(!show)}>
        {show ? "დამალე" : "აჩვენე"}
      </button>

      <br /><br />

      {show && <h3>სრული სახელი: {name} {surname}</h3>}
    </div>
  );
}

export default App;
