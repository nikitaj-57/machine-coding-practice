// Concepts to remember :
// useInterval : fires the action in intervals provided and returns a id
// clearInterval : It kills/stops the setInterval only and only with the help of id
// useRef : directly used on DOM object for manipulation
import { useState, useRef } from "react";

function App() {
  const [time, setTime] = useState(0);
  const timerRef = useRef();
  const handlestart = () => {
    debugger;
    timerRef.current = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
  };
  const handlePause = () => {
    clearInterval(timerRef.current);
  };
  const handleReset = () => {
    clearInterval(timerRef.current);
    setTime(0);
  };
  return (
    <div>
      <p>Stopwatch</p>
      <div>{time}</div>
      <button onClick={handlestart}>Start</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default App;
