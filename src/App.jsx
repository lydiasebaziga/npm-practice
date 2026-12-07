import { useState } from "react";
import Clock from "./components/Clock";
import Confetti from "./components/Confetti";
import Toggle from "./components/Toggle";
import "./App.css";

function App() {
  const [showConfetti, setShowConfetti] = useState(true);

  return (
    <div className="app">
      {showConfetti && <Confetti />}
      <h1>NPM Packages Practice</h1>
      <Toggle checked={showConfetti} onChange={setShowConfetti} />
      <Clock />
    </div>
  );
}

export default App;
