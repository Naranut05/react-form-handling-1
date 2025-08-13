import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Greeting Message");

  const [inputText, setInputText] = useState("");

  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button
          onClick={() => {
            setGreetingMessage(inputText);
          }}
        >
          Update text
        </button>
      </div>
    </div>
  );
}

export default App;
