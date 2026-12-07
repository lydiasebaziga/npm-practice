import { useState, useEffect } from "react";
import ReactClock from "react-clock";
import "react-clock/dist/Clock.css";

export default function Clock() {
  const [value, setValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="clock-box">
      <h2>Current Time</h2>
      <ReactClock value={value} size={200} />
      <p>{value.toLocaleTimeString()}</p>
    </div>
  );
}
