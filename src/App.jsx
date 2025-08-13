import { useState } from "react";
import "./App.css";

function App() {
  const [_displayText, _setDisplayText] = useState("Greeting Message");
  const [_newDisplay, _setNewDisplay] = useState("");

  return (
    <div className="App">
      <div className="greeting-container">{_displayText}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message"
          type="text"
          value={_newDisplay}
          onChange={(e) => _setNewDisplay(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={() => _setDisplayText(_newDisplay)}>
          Update text
        </button>
      </div>
    </div>
  );
}

export default App;
