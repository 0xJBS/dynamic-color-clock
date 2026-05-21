import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css'; // Importing the custom styles for Step 4

function App() {
  //// 1. State to hold the current time
  const [currentTime, setCurrentTime] = useState(new Date());

  ///// 2. UseEffect to create a timer which will update the state every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    //// Cleaning up the interval when the component unmounts to prevent memory leaks
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <div className="clock-card">
        <h1>Dynamic Color Clock</h1>
        {/* Step 2: Using date-fns format function inside curly braces */}
        <p className="time-display">
          {format(currentTime, 'pp')}
        </p>
        <p className="date-display">
          {format(currentTime, 'PPPP')}
        </p>
      </div>
    </div>
  );
}

export default App;