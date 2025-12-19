import { useEffect, useState } from "react";
import "./App.css";
import "./math.js";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/ev-status")
      .then(res => res.json())
      .then(result => setData(result));
  }, []);

  if (!data) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1>EV Battery Status Dashboard</h1>

      <div className="card">Battery: {data.batteryPercentage}%</div>
      <div className="card">Range: {data.remainingRange} km</div>
      <div className="card">Charging: {data.chargingStatus}</div>
      <div className="card">Motor Temp: {data.motorTemperature}°C</div>
      
      {data.batteryPercentage > 60 && (
        <p className="Congratulations">full charged congrats ! </p>
      )}

      {data.batteryPercentage < 20 && (
        <p className="warning">⚠ Battery Low!</p>
      )} 

    </div>
  );
}


export default App;