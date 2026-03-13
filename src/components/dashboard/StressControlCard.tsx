type StressControlCardProps = {
  chaos: number;
  updateInterval: number;
  onChaosChange: (value: number) => void;
};

const StressControlCard = ({
  chaos,
  updateInterval,
  onChaosChange,
}: StressControlCardProps) => {
  return (
    <section className="card">
      <p className="label">Stress Control</p>
      <p className="chaos-value">Chaos: {chaos}%</p>
      <input
        className="chaos-slider"
        type="range"
        min="0"
        max="100"
        value={chaos}
        onChange={(event) => onChaosChange(Number(event.target.value))}
      />
      <p className="slider-caption">Refresh cadence: {updateInterval}ms</p>
    </section>
  );
};

export default StressControlCard;
