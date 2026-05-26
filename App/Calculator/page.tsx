"use client";

import React, { useState } from "react";

// A small, beginner-friendly calculator component for React / Next.js.
// This file can be used as a Next.js route page at App/Calculator/page.tsx.
export default function ModernCalculator() {
  // The number currently visible on the calculator screen.
  const [displayValue, setDisplayValue] = useState("0");

  // The first number selected before choosing an operator.
  const [storedValue, setStoredValue] = useState<number | null>(null);

  // The active math operator: +, -, ×, or ÷.
  const [operator, setOperator] = useState<string | null>(null);

  // When true, the next digit press should replace the display instead of appending.
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  // Stores a user-friendly error message, such as division by zero.
  const [error, setError] = useState<string | null>(null);

  const MAX_DISPLAY_LENGTH = 12;

  // Clears every part of the calculator state.
  function clearCalculator() {
    setDisplayValue("0");
    setStoredValue(null);
    setOperator(null);
    setWaitingForSecondNumber(false);
    setError(null);
  }

  // Adds a digit to the display, with a small length limit to avoid layout issues.
  function handleDigitClick(digit: string) {
    if (error) {
      clearCalculator();
      setDisplayValue(digit);
      return;
    }

    if (waitingForSecondNumber) {
      setDisplayValue(digit);
      setWaitingForSecondNumber(false);
      return;
    }

    if (displayValue.length >= MAX_DISPLAY_LENGTH) {
      setError("Number is too long");
      return;
    }

    // Avoid values like "0008" by replacing the initial zero.
    setDisplayValue(displayValue === "0" ? digit : displayValue + digit);
  }

  // Adds a decimal point if the current number does not already have one.
  function handleDecimalClick() {
    if (error) {
      clearCalculator();
      setDisplayValue("0.");
      return;
    }

    if (waitingForSecondNumber) {
      setDisplayValue("0.");
      setWaitingForSecondNumber(false);
      return;
    }

    if (!displayValue.includes(".")) {
      setDisplayValue(displayValue + ".");
    }
  }

  // Performs one basic calculation and returns either a number or null for invalid math.
  function calculate(firstNumber: number, secondNumber: number, selectedOperator: string) {
    switch (selectedOperator) {
      case "+":
        return firstNumber + secondNumber;
      case "-":
        return firstNumber - secondNumber;
      case "×":
        return firstNumber * secondNumber;
      case "÷":
        if (secondNumber === 0) {
          return null;
        }
        return firstNumber / secondNumber;
      default:
        return secondNumber;
    }
  }

  // Handles +, -, ×, and ÷ button clicks.
  function handleOperatorClick(nextOperator: string) {
    if (error) return;

    const inputNumber = Number(displayValue);

    // First operator press: save the current number and wait for the next one.
    if (storedValue === null) {
      setStoredValue(inputNumber);
      setOperator(nextOperator);
      setWaitingForSecondNumber(true);
      return;
    }

    // If the user presses operators repeatedly, update the operator only.
    if (operator && waitingForSecondNumber) {
      setOperator(nextOperator);
      return;
    }

    if (operator) {
      const result = calculate(storedValue, inputNumber, operator);

      if (result === null) {
        setError("Cannot divide by zero");
        setDisplayValue("Error");
        setStoredValue(null);
        setOperator(null);
        setWaitingForSecondNumber(true);
        return;
      }

      const formattedResult = formatResult(result);
      setDisplayValue(formattedResult);
      setStoredValue(Number(formattedResult));
      setOperator(nextOperator);
      setWaitingForSecondNumber(true);
    }
  }

  // Handles the equals button.
  function handleEqualsClick() {
    if (error || storedValue === null || operator === null) return;

    const inputNumber = Number(displayValue);
    const result = calculate(storedValue, inputNumber, operator);

    if (result === null) {
      setError("Cannot divide by zero");
      setDisplayValue("Error");
      setStoredValue(null);
      setOperator(null);
      setWaitingForSecondNumber(true);
      return;
    }

    setDisplayValue(formatResult(result));
    setStoredValue(null);
    setOperator(null);
    setWaitingForSecondNumber(true);
  }

  // Toggles the sign of the currently displayed number.
  function toggleSign() {
    if (error || displayValue === "0") return;
    setDisplayValue(displayValue.startsWith("-") ? displayValue.slice(1) : `-${displayValue}`);
  }

  // Converts the current number into a percentage.
  function handlePercentClick() {
    if (error) return;
    const result = Number(displayValue) / 100;
    setDisplayValue(formatResult(result));
  }

  // Keeps long decimal results readable for the small calculator display.
  function formatResult(value: number) {
    if (!Number.isFinite(value)) {
      return "Error";
    }

    const roundedValue = Number(value.toFixed(8));
    const resultText = String(roundedValue);

    if (resultText.length > MAX_DISPLAY_LENGTH) {
      return roundedValue.toExponential(4);
    }

    return resultText;
  }

  const buttons = [
    { label: "C", onClick: clearCalculator, className: "bg-zinc-200 text-zinc-950 hover:bg-zinc-300" },
    { label: "+/-", onClick: toggleSign, className: "bg-zinc-200 text-zinc-950 hover:bg-zinc-300" },
    { label: "%", onClick: handlePercentClick, className: "bg-zinc-200 text-zinc-950 hover:bg-zinc-300" },
    { label: "÷", onClick: () => handleOperatorClick("÷"), className: "bg-orange-500 text-white hover:bg-orange-600" },
    { label: "7", onClick: () => handleDigitClick("7") },
    { label: "8", onClick: () => handleDigitClick("8") },
    { label: "9", onClick: () => handleDigitClick("9") },
    { label: "×", onClick: () => handleOperatorClick("×"), className: "bg-orange-500 text-white hover:bg-orange-600" },
    { label: "4", onClick: () => handleDigitClick("4") },
    { label: "5", onClick: () => handleDigitClick("5") },
    { label: "6", onClick: () => handleDigitClick("6") },
    { label: "-", onClick: () => handleOperatorClick("-"), className: "bg-orange-500 text-white hover:bg-orange-600" },
    { label: "1", onClick: () => handleDigitClick("1") },
    { label: "2", onClick: () => handleDigitClick("2") },
    { label: "3", onClick: () => handleDigitClick("3") },
    { label: "+", onClick: () => handleOperatorClick("+"), className: "bg-orange-500 text-white hover:bg-orange-600" },
    { label: "0", onClick: () => handleDigitClick("0"), className: "col-span-2" },
    { label: ".", onClick: handleDecimalClick },
    { label: "=", onClick: handleEqualsClick, className: "bg-orange-500 text-white hover:bg-orange-600" },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-6">
      <section className="w-full max-w-sm rounded-3xl bg-zinc-900 p-5 shadow-2xl">
        <div className="mb-4 rounded-2xl bg-zinc-950 px-4 py-6 text-right">
          <p className="mb-2 h-5 text-sm text-red-400">{error}</p>
          <p className="break-all text-5xl font-semibold tracking-tight text-white">{displayValue}</p>
          <p className="mt-2 h-5 text-sm text-zinc-500">
            {storedValue !== null && operator ? `${storedValue} ${operator}` : ""}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((button) => (
            <button
              key={button.label}
              type="button"
              onClick={button.onClick}
              className={`rounded-2xl bg-zinc-800 p-4 text-xl font-medium text-white transition active:scale-95 hover:bg-zinc-700 ${
                button.className ?? ""
              }`}
              aria-label={`Calculator button ${button.label}`}
            >
              {button.label}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
