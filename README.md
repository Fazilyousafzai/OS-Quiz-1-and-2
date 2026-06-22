# CPU Scheduling Simulator

An interactive React app that visualizes four classic operating-system CPU
scheduling algorithms. Enter a list of processes, click **Simulate**, and see the
resulting **Gantt chart** plus per-process **turnaround** and **waiting time**
metrics.

## Algorithms

| Tab | Algorithm | Input format | Rule |
| --- | --- | --- | --- |
| **FCFS** | First Come First Serve | `Name,Burst` | Run in the order entered |
| **SJF** | Shortest Job First (non-preemptive) | `Name,Burst` | Shortest burst runs first |
| **Round Robin** | Round Robin | `Name,Burst` + quantum | Each process runs one time quantum, then yields |
| **Priority** | Priority (non-preemptive) | `Name,Burst,Priority` | Lowest priority number runs first |

Input is one process per line, for example:

```
P1,5
P2,3
P3,7
```

For Priority scheduling, add a third value:

```
P1,5,2
P2,3,1
P3,7,3
```

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default <http://localhost:5173>).

### Other scripts

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Project structure

```
src/
  App.jsx                       # tab navigation between the four simulators
  main.jsx                      # React entry point
  index.css                     # shared styling
  components/
    FCFSSimulator.jsx
    SJFSimulator.jsx
    RoundRobinSimulator.jsx
    PrioritySimulator.jsx
    ResultView.jsx              # shared Gantt chart + metrics table
```

## Notes

- Arrival times are assumed to be `0` for all processes (the inputs don't supply
  arrival times), so turnaround time equals completion time.
- Metrics are derived from the Gantt timeline, which means they remain correct
  for Round Robin where a process is split across several time slices.
- All schedulers here are **non-preemptive** except Round Robin, which is
  preemptive by time quantum.
