const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/ev-status", (req, res) => {
  res.json({
     batteryPercentage: 65,
     remainingRange: 120,
     chargingStatus: "Charging",
     motorTemperature: 55
  });
});


app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

// alert("wellcome to my page ");