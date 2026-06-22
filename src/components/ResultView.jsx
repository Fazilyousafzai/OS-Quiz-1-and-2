import React from "react";

/**
 * Shared results renderer used by every scheduling simulator.
 *
 * It takes the Gantt timeline (an array of { process, start, end, priority? })
 * and renders:
 *   1. a proportional, colour-coded Gantt chart with a time axis, and
 *   2. a metrics table (completion / turnaround / waiting time per process).
 *
 * Metrics are derived purely from the Gantt timeline, so they work even for
 * algorithms like Round Robin where a process appears in several slices.
 * Arrival time is assumed to be 0 for every process (none of the inputs
 * provide arrival times).
 */

// Distinct, harmonious colours assigned per process (by first appearance).
const PALETTE = [
  { bar: "#6366f1", name: "#c7d2fe" }, // indigo
  { bar: "#10b981", name: "#a7f3d0" }, // emerald
  { bar: "#f59e0b", name: "#fde68a" }, // amber
  { bar: "#f43f5e", name: "#fecdd3" }, // rose
  { bar: "#0ea5e9", name: "#bae6fd" }, // sky
  { bar: "#a855f7", name: "#e9d5ff" }, // purple
  { bar: "#14b8a6", name: "#99f6e4" }, // teal
  { bar: "#fb923c", name: "#fed7aa" }, // orange
];

export default function ResultView({ gantt }) {
  if (!gantt || gantt.length === 0) return null;

  // Map each unique process name to a stable colour + first-appearance order.
  const order = [...new Set(gantt.map((g) => g.process))];
  const colorOf = (process) => PALETTE[order.indexOf(process) % PALETTE.length];

  const totalEnd = gantt[gantt.length - 1].end;
  // Adaptive scale: wide enough to read, capped so it never gets huge.
  const UNIT = Math.max(34, Math.min(58, Math.floor(720 / Math.max(totalEnd, 1))));
  const trackWidth = totalEnd * UNIT;

  // Unique, sorted boundary times for the axis ticks: 0 + every segment end.
  const ticks = [...new Set([0, ...gantt.map((g) => g.end)])].sort((a, b) => a - b);

  const metrics = computeMetrics(gantt, order);
  const avg = (key) =>
    (metrics.reduce((sum, m) => sum + m[key], 0) / metrics.length).toFixed(2);

  return (
    <div className="results">
      <h3 className="results__title">Gantt Chart</h3>

      <div className="gantt">
        <div className="gantt__scroll">
          <div className="gantt__bars" style={{ width: trackWidth }}>
            {gantt.map((item, index) => {
              const c = colorOf(item.process);
              const left = item.start * UNIT;
              const width = (item.end - item.start) * UNIT;
              return (
                <div
                  key={index}
                  className="gantt__bar"
                  title={`${item.process}: ${item.start} → ${item.end}`}
                  style={{
                    left,
                    width,
                    background: `linear-gradient(180deg, ${c.bar}3d, ${c.bar}14)`,
                    borderColor: `${c.bar}80`,
                    boxShadow: `inset 0 0 0 1px ${c.bar}26`,
                  }}
                >
                  <span className="gantt__bar-name" style={{ color: c.name }}>
                    {item.process}
                  </span>
                  {item.priority !== undefined && (
                    <span className="gantt__bar-sub">prio {item.priority}</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="gantt__axis" style={{ width: trackWidth }}>
            {ticks.map((t) => (
              <span key={t} className="gantt__tick" style={{ left: t * UNIT }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <h3 className="results__title">Process Metrics</h3>

      <table className="metrics">
        <thead>
          <tr>
            <th>Process</th>
            <th>Burst</th>
            <th>Completion</th>
            <th>Turnaround</th>
            <th>Waiting</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m) => (
            <tr key={m.process}>
              <td>
                <span className="metrics__dot" style={{ background: colorOf(m.process).bar }} />
                {m.process}
              </td>
              <td>{m.burst}</td>
              <td>{m.completion}</td>
              <td>{m.turnaround}</td>
              <td>{m.waiting}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3}>Average</td>
            <td>{avg("turnaround")}</td>
            <td>{avg("waiting")}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function computeMetrics(gantt, order) {
  const byProcess = new Map();

  gantt.forEach(({ process, start, end }) => {
    const entry = byProcess.get(process) || { burst: 0, completion: 0 };
    entry.burst += end - start;
    entry.completion = Math.max(entry.completion, end);
    byProcess.set(process, entry);
  });

  return order.map((process) => {
    const { burst, completion } = byProcess.get(process);
    const turnaround = completion; // arrival assumed 0
    const waiting = turnaround - burst;
    return { process, burst, completion, turnaround, waiting };
  });
}
