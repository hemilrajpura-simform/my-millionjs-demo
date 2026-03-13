type ActiveNodesCardProps = {
  activeNodes: number;
  totalNodes: number;
};

const ActiveNodesCard = ({ activeNodes, totalNodes }: ActiveNodesCardProps) => {
  return (
    <section className="card">
      <p className="label">Active Nodes</p>
      <div className="counter-row">
        <p className="counter-value">{activeNodes.toLocaleString()}</p>
        <span className="counter-total">
          / {totalNodes.toLocaleString()} Online
        </span>
      </div>
      <div className="status-row">
        <span className="dot" />
        <span>Cluster heartbeat nominal</span>
      </div>
    </section>
  );
};

export default ActiveNodesCard;
