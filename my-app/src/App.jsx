import { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const add = () => setResult(Number(num1) + Number(num2));
  const subtract = () => setResult(Number(num1) - Number(num2));
  const multiply = () => setResult(Number(num1) * Number(num2));
  const divide = () => {
    if (Number(num2) === 0) {
      setResult("Cannot divide by 0");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };

  const clear = () => {
    setNum1("");
    setNum2("");
    setResult("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Professional Calculator</h1>

      <input
        type="number"
        placeholder="First Number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Second Number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={add}>+</button>{" "}
      <button onClick={subtract}>-</button>{" "}
      <button onClick={multiply}>×</button>{" "}
      <button onClick={divide}>÷</button>{" "}
      <button onClick={clear}>Clear</button>

      <h2>Result: {result}</h2>
    </div>
  );
}

export default App;