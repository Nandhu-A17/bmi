import React, { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (weight <= 0 || height <= 0 || !weight || !height) {
      alert("Please enter valid values");
      return;
    }

    let h = height / 100;
    let result = weight / (h * h);

    setBmi(result.toFixed(2));

    if (result < 18.5)
      setCategory("Underweight");
    else if (result < 25)
      setCategory("Normal Weight");
    else if (result < 30)
      setCategory("Overweight");
    else
      setCategory("Obese");
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <label>Weight (kg)</label>
      <input
        type="number"
        placeholder="Enter weight"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <label>Height (cm)</label>
      <input
        type="number"
        placeholder="Enter height"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <button onClick={calculateBMI}>
        Calculate BMI
      </button>

      {bmi !== null && (
        <div className="result">
          <h2>Your BMI: {bmi}</h2>
          <h3>Category: {category}</h3>
        </div>
      )}
    </div>
  );
}

export default App;