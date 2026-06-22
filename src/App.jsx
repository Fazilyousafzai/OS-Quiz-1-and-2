import React, { useState } from "react";
import FCFSSimulator from "./components/FCFSSimulator.jsx";
import SJFSimulator from "./components/SJFSimulator.jsx";
import RoundRobinSimulator from "./components/RoundRobinSimulator.jsx";
import PrioritySimulator from "./components/PrioritySimulator.jsx";

const TABS = [
  { id: "fcfs", label: "First Come First Serve", code: "FCFS", Component: FCFSSimulator },
  { id: "sjf", label: "Shortest Job First", code: "SJF", Component: SJFSimulator },
  { id: "rr", label: "Round Robin", code: "RR", Component: RoundRobinSimulator },
  { id: "priority", label: "Priority Scheduling", code: "PRI", Component: PrioritySimulator },
];

export default function App() {
  const [active, setActive] = useState("fcfs");
  const ActiveComponent = TABS.find((t) => t.id === active).Component;

  return (
    <div className="app">
      <header className="app__header">
        <span className="app__badge">Operating Systems</span>
        <h1>CPU Scheduling Simulator</h1>
        <p>Visualize how the classic scheduling algorithms order processes on the CPU.</p>
      </header>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${active === tab.id ? "tab--active" : ""}`}
            onClick={() => setActive(tab.id)}
          >
            <span className="tab__code">{tab.code}</span>
            <span className="tab__label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <ActiveComponent />

      <footer className="app__footer">
        Built with React + Vite · Proportional Gantt chart with turnaround &amp; waiting-time metrics
      </footer>
    </div>
  );
}
