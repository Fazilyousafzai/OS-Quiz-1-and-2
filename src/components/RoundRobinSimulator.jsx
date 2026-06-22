import React, { useState } from "react";
import ResultView from "./ResultView.jsx";

export default function RoundRobinSimulator() {
  const [processInput, setProcessInput] = useState("P1,5\nP2,3\nP3,7");
  const [quantum, setQuantum] = useState(2);
  const [result, setResult] = useState([]);

  const simulate = () => {
    const processes = processInput
      .trim()
      .split("\n")
      .map((line) => {
        const [name, burst] = line.split(",");
        return {
          name: name.trim(),
          remaining: parseInt(burst.trim(), 10),
        };
      });

    const queue = [...processes];
    const gantt = [];
    let currentTime = 0;

    while (queue.length > 0) {
      const process = queue.shift();

      const executionTime = Math.min(process.remaining, quantum);

      gantt.push({
        process: process.name,
        start: currentTime,
        end: currentTime + executionTime,
      });

      currentTime += executionTime;
      process.remaining -= executionTime;

      if (process.remaining > 0) {
        queue.push(process);
      }
    }

    setResult(gantt);
  };

  return (
    <section className="card">
      <h2>Round Robin</h2>
      <p className="card__hint">
        Each process runs for at most one time quantum, then yields the CPU.
        Format: <code>Name,Burst</code> — one per line.
      </p>

      <textarea
        rows={6}
        value={processInput}
        onChange={(e) => setProcessInput(e.target.value)}
      />

      <label className="field">
        Time Quantum:
        <input
          type="number"
          min="1"
          value={quantum}
          onChange={(e) => setQuantum(Number(e.target.value))}
        />
      </label>

      <div>
        <button className="btn" onClick={simulate}>
          Simulate
        </button>
      </div>

      <ResultView gantt={result} />
    </section>
  );
}
