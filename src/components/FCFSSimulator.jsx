import React, { useState } from "react";
import ResultView from "./ResultView.jsx";

export default function FCFSSimulator() {
  const [processInput, setProcessInput] = useState("P1,5\nP2,3\nP3,7");
  const [result, setResult] = useState([]);

  const simulate = () => {
    const processes = processInput
      .trim()
      .split("\n")
      .map((line) => {
        const [name, burst] = line.split(",");
        return {
          name: name.trim(),
          burst: parseInt(burst.trim(), 10),
        };
      });

    const gantt = [];
    let currentTime = 0;

    // FCFS → process in entered order
    processes.forEach((process) => {
      gantt.push({
        process: process.name,
        start: currentTime,
        end: currentTime + process.burst,
      });

      currentTime += process.burst;
    });

    setResult(gantt);
  };

  return (
    <section className="card">
      <h2>First Come First Serve (FCFS)</h2>
      <p className="card__hint">
        Processes run in the order they are entered. Format:{" "}
        <code>Name,Burst</code> — one per line.
      </p>

      <textarea
        rows={6}
        value={processInput}
        onChange={(e) => setProcessInput(e.target.value)}
      />

      <div>
        <button className="btn" onClick={simulate}>
          Simulate
        </button>
      </div>

      <ResultView gantt={result} />
    </section>
  );
}
