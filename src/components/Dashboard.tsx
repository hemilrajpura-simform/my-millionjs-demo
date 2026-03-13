import { useEffect, useMemo, useRef, useState } from "react";
import "../App.css";
import ActivityFeed, { type ActivityEvent } from "./dashboard/ActivityFeed";
import NodeMatrix from "./dashboard/NodeMatrix";
import StatusHud from "./dashboard/StatusHud";

const TOTAL_NODES = 1500;
const MAX_EVENTS = 100;

const createInitialLoads = () =>
  Array.from(
    { length: TOTAL_NODES },
    () => Math.floor(Math.random() * 55) + 20,
  );

const stamp = () =>
  new Date().toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

const Dashboard = () => {
  const [chaos, setChaos] = useState(42);
  const [nodeLoads, setNodeLoads] = useState(createInitialLoads);
  const [activeNodes, setActiveNodes] = useState(TOTAL_NODES);
  const [events, setEvents] = useState<ActivityEvent[]>(() => [
    { id: 1, message: `[${stamp()}] Core Monitor initialized` },
    { id: 2, message: `[${stamp()}] Node lattice synchronized` },
  ]);
  const nextEventId = useRef(3);

  const overallLoad = useMemo(() => {
    const total = nodeLoads.reduce((sum, value) => sum + value, 0);
    return Math.round(total / nodeLoads.length);
  }, [nodeLoads]);

  const updateInterval = useMemo(() => {
    const min = 80;
    const max = 1100;
    return Math.max(min, max - chaos * 10);
  }, [chaos]);

  useEffect(() => {
    const timer = setInterval(() => {
      setNodeLoads((prev) => {
        const next = [...prev];
        const updates = 18 + Math.floor(chaos * 1.4);

        for (let i = 0; i < updates; i += 1) {
          const idx = Math.floor(Math.random() * TOTAL_NODES);
          const delta = Math.floor(Math.random() * 31) - 15;
          const baselineBoost = chaos > 65 && Math.random() > 0.78 ? 15 : 0;
          next[idx] = Math.max(
            0,
            Math.min(100, next[idx] + delta + baselineBoost),
          );
        }

        return next;
      });

      setActiveNodes((prev) => {
        const dropChance = 0.008 + chaos / 3000;
        const recoverChance = 0.015;
        const randomDrift = Math.random();

        if (randomDrift < dropChance) {
          return Math.max(
            TOTAL_NODES - 42,
            prev - (1 + Math.floor(Math.random() * 3)),
          );
        }

        if (randomDrift > 1 - recoverChance) {
          return Math.min(
            TOTAL_NODES,
            prev + (1 + Math.floor(Math.random() * 2)),
          );
        }

        return prev;
      });

      setEvents((prev) => {
        const hotNode = Math.floor(Math.random() * TOTAL_NODES);
        const signal = Math.random();

        let entry = `[${stamp()}] Node ${hotNode} stable`;
        if (signal > 0.9) {
          entry = `[${stamp()}] Node ${hotNode} critical thermal event`;
        } else if (signal > 0.73) {
          entry = `[${stamp()}] Node ${hotNode} overheated`;
        } else if (signal > 0.55) {
          entry = `[${stamp()}] Node ${hotNode} load spike detected`;
        }

        return [{ id: nextEventId.current++, message: entry }, ...prev].slice(
          0,
          MAX_EVENTS,
        );
      });
    }, updateInterval);

    return () => clearInterval(timer);
  }, [chaos, updateInterval]);

  return (
    <main className="pulse-shell">
      <StatusHud
        overallLoad={overallLoad}
        activeNodes={activeNodes}
        totalNodes={TOTAL_NODES}
        chaos={chaos}
        updateInterval={updateInterval}
        onChaosChange={setChaos}
      />

      <section className="core-grid">
        <NodeMatrix nodeLoads={nodeLoads} totalNodes={TOTAL_NODES} />
        <ActivityFeed events={events} />
      </section>
    </main>
  );
};

export default Dashboard;
