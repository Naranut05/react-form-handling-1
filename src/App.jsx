import "./App.css";
import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [greeting, setGreeting] = useState("Greeting Message");

  return (
    <div className="App">
      <div className="greeting-container">{greeting}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value={input} onChange={(e) => setInput(e.target.value)}/>
      </div>

      <div className="buttons">
        <button onClick={() => setGreeting(input)}>Update text</button>
      </div>
    </div>
  );
}

export default App;
