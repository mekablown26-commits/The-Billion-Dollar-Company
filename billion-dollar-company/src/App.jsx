"use client";

import { useEffect, useState } from "react";
import "./index.css";

export default function App() {
  const [amount, setAmount] = useState("");
  const [highlightedDays, setHighlightedDays] = useState([]);
  const [totalSaved, setTotalSaved] = useState(0);
  const [popup, setPopup] = useState("");

  /* 🔥 SINGLE SOURCE OF TRUTH */
  const [hue, setHue] = useState(() => {
    return Number(localStorage.getItem("themeHue")) || 45;
  });

  /* Load saved progress */
  useEffect(() => {
    const savedDays =
      JSON.parse(localStorage.getItem("highlightedDays")) || [];
    const savedTotal =
      Number(localStorage.getItem("totalSaved")) || 0;

    setHighlightedDays(savedDays);
    setTotalSaved(savedTotal);
  }, []);

  /* Apply theme */
  useEffect(() => {
    const color = `hsl(${hue}, 100%, 50%)`;

    document.documentElement.style.setProperty(
      "--accent-color",
      color
    );

    localStorage.setItem("themeHue", hue);
  }, [hue]);

  function handleDeposit() {
    const value = Number(amount);

    if (value < 1 || value > 365) {
      alert("Enter an amount between 1 and 365");
      return;
    }

    if (!highlightedDays.includes(value)) {
      const updatedDays = [...highlightedDays, value];
      setHighlightedDays(updatedDays);
      localStorage.setItem(
        "highlightedDays",
        JSON.stringify(updatedDays)
      );
    }

    const newTotal = totalSaved + value;
    setTotalSaved(newTotal);
    localStorage.setItem("totalSaved", newTotal);

    if (value % 50 === 0) {
      setPopup(`🔥 Checkpoint reached: Day ${value}!`);
      setTimeout(() => setPopup(""), 4000);
    }

    setAmount("");
  }

  const progressPercent = Math.min(
    (highlightedDays.length / 365) * 100,
    100
  );

  return (
    <div className="background-container">
      <div className="background-image"></div>
      <div className="background-overlay"></div>

      <div className="app">
        <h1>The Billion Dollar Company</h1>
        <p className="tagline">
          Build discipline. Build wealth. One shilling at a time.
        </p>

        <h3>Total Saved: KES {totalSaved}</h3>

        {/* Progress Wheel */}
        <div className="progress-wrapper">
          <svg width="120" height="120">
            <circle
              cx="60"
              cy="60"
              r="50"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="10"
              fill="none"
            />
            <circle
              cx="60"
              cy="60"
              r="50"
              stroke="var(--accent-color)"
              strokeWidth="10"
              fill="none"
              strokeDasharray={314}
              strokeDashoffset={
                314 - (314 * progressPercent) / 100
              }
              strokeLinecap="round"
            />
          </svg>
          <span>{Math.round(progressPercent)}%</span>
        </div>

        {/* Theme Slider */}
        <div className="color-picker">
          <label>Theme Color</label>

          <input
            type="range"
            min="0"
            max="360"
            value={hue}
            onChange={(e) => setHue(Number(e.target.value))}
          />

          <span
            className="color-preview"
            style={{
              backgroundColor: `hsl(${hue}, 100%, 50%)`,
            }}
          />
        </div>

        <div className="input">
          <input
            type="number"
            placeholder="Enter amount (1–365)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button onClick={handleDeposit}>Deposit</button>
        </div>

        <div className="calendar">
          {Array.from({ length: 365 }, (_, i) => i + 1).map(
            (day) => (
              <div
                key={day}
                className={`day ${
                  highlightedDays.includes(day)
                    ? "highlighted"
                    : ""
                }`}
              >
                {day}
              </div>
            )
          )}
        </div>

        {popup && <div className="popup">{popup}</div>}
      </div>
    </div>
    
  );
}
