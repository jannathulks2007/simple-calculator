import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  const inputNumber = (number) => {
    if (display === "Error") {
      setDisplay(number);
      return;
    }
    if (waitingForSecondNumber) {
      setDisplay(number);
      setWaitingForSecondNumber(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  const inputDecimal = () => {
    if (display === "Error") {
      setDisplay("0.");
      return;
    }
    if (waitingForSecondNumber) {
      setDisplay("0.");
      setWaitingForSecondNumber(false);
      return;
    }
    if (!display.includes(".")) setDisplay(display + ".");
  };

  const clearCalculator = () => {
    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecondNumber(false);
  };

  const calculate = (num1, num2, op) => {
    switch (op) {
      case "+": return num1 + num2;
      case "-": return num1 - num2;
      case "*": return num1 * num2;
      case "/": return num2 === 0 ? "Error" : num1 / num2;
      default: return num2;
    }
  };

  const inputOperator = (nextOperator) => {
    const inputValue = parseFloat(display);
    if (display === "Error") return;

    if (operator && waitingForSecondNumber) {
      setOperator(nextOperator);
      return;
    }

    if (firstNumber === null) {
      setFirstNumber(inputValue);
    } else if (operator) {
      const result = calculate(firstNumber, inputValue, operator);
      if (result === "Error") {
        setDisplay("Error");
        setFirstNumber(null);
        setOperator(null);
        return;
      }
      setDisplay(String(result));
      setFirstNumber(result);
    }

    setWaitingForSecondNumber(true);
    setOperator(nextOperator);
  };

  const performCalculation = () => {
    if (firstNumber === null || operator === null) return;

    const result = calculate(firstNumber, parseFloat(display), operator);
    setDisplay(result === "Error" ? "Error" : String(result));
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecondNumber(true);
  };

  const deleteLast = () => {
    if (display === "Error") {
      clearCalculator();
      return;
    }
    setDisplay(display.length === 1 ? "0" : display.slice(0, -1));
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="calculator-header">
          <h1>Calculator</h1>
          <span>React.js</span>
        </div>

        <div className="display">
          <div className="display-value">{display}</div>
        </div>

        <div className="buttons">
          <button className="clear" onClick={clearCalculator}>C</button>
          <button className="delete" onClick={deleteLast}>DEL</button>
          <button className="operator" onClick={() => inputOperator("/")}>÷</button>
          <button className="operator" onClick={() => inputOperator("*")}>×</button>

          <button onClick={() => inputNumber("7")}>7</button>
          <button onClick={() => inputNumber("8")}>8</button>
          <button onClick={() => inputNumber("9")}>9</button>
          <button className="operator" onClick={() => inputOperator("-")}>−</button>

          <button onClick={() => inputNumber("4")}>4</button>
          <button onClick={() => inputNumber("5")}>5</button>
          <button onClick={() => inputNumber("6")}>6</button>
          <button className="operator" onClick={() => inputOperator("+")}>+</button>

          <button onClick={() => inputNumber("1")}>1</button>
          <button onClick={() => inputNumber("2")}>2</button>
          <button onClick={() => inputNumber("3")}>3</button>
          <button className="equals" onClick={performCalculation}>=</button>

          <button className="zero" onClick={() => inputNumber("0")}>0</button>
          <button onClick={inputDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
