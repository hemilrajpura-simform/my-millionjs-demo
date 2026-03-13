type SystemHealthCardProps = {
  overallLoad: number;
};

const SystemHealthCard = ({ overallLoad }: SystemHealthCardProps) => {
  const gaugeStyle = {
    background: `conic-gradient(#38bdf8 ${overallLoad * 3.6}deg, #1e293b 0deg)`,
  };

  return (
    <section className="card card-gauge">
      <p className="label">System Health</p>
      <div className="gauge" style={gaugeStyle}>
        <div className="gauge-core">
          <span className="gauge-value">{overallLoad}%</span>
          <span className="gauge-sub">Overall Load</span>
        </div>
      </div>
    </section>
  );
};

export default SystemHealthCard;
