import React, { useState } from "react";
import ResultView from "./ResultView.jsx";

export default function PrioritySimulator() {
  const [processInput, setProcessInput] = useState("P1,5,2\nP2,3,1\nP3,7,3");
  const [result, setResult] = useState([]);

  const simulate = () => {
    const processes = processInput
      .trim()
      .split("\n")
      .map((line) => {
        const [name, burst, priority] = line.split(",");
        return {
          name: name.trim(),
          burst: parseInt(burst.trim(), 10),
          priority: parseInt(priority.trim(), 10),
        };
      });

    // Sort by priority (smaller number = higher priority)
    const sortedProcesses = [...processes].sort(
      (a, b) => a.priority - b.priority
    );

    const gantt = [];
    let currentTime = 0;

    sortedProcesses.forEach((process) => {
      gantt.push({
        process: process.name,
        priority: process.priority,
        start: currentTime,
        end: currentTime + process.burst,
      });

      currentTime += process.burst;
    });

    setResult(gantt);
  };

  return (
    <section className="card">
      <h2>Priority Scheduling</h2>
      <p className="card__hint">
        Non-preemptive: lowest priority number runs first. Format:{" "}
        <code>Name,Burst,Priority</code> — one per line.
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
