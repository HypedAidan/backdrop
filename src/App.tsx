import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <main className="container">

      <div className="background">
        <p>
          This is some text behind the frosted glass box. Try typing something in
          the input below.
        </p>
      </div>

      <div className="frosted-box">
        <input
          type="text"
          placeholder="Type here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p>{text}</p>
      </div>
    </main>
  );
}

export default App;
