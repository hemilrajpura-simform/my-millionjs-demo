import ActiveNodesCard from "./ActiveNodesCard";
import StressControlCard from "./StressControlCard";
import SystemHealthCard from "./SystemHealthCard";

type StatusHudProps = {
  overallLoad: number;
  activeNodes: number;
  totalNodes: number;
  chaos: number;
  updateInterval: number;
  onChaosChange: (value: number) => void;
};

const StatusHud = ({
  overallLoad,
  activeNodes,
  totalNodes,
  chaos,
  updateInterval,
  onChaosChange,
}: StatusHudProps) => {
  return (
    <header className="hud-grid">
      <SystemHealthCard overallLoad={overallLoad} />
      <ActiveNodesCard activeNodes={activeNodes} totalNodes={totalNodes} />
      <StressControlCard
        chaos={chaos}
        updateInterval={updateInterval}
        onChaosChange={onChaosChange}
      />
    </header>
  );
};

export default StatusHud;
