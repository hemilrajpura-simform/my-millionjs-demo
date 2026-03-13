import { block, For } from "million/react";
import { ComponentType } from "react";

const getLoadLevel = (load: number) => {
  if (load >= 85) return "critical";
  if (load >= 65) return "high";
  if (load >= 35) return "medium";
  return "low";
};

type NodeMatrixProps = {
  nodeLoads: number[];
  totalNodes: number;
};

type NodeCellProps = {
  nodeId: number;
  load: number;
};

type RenderEngine = "React" | "Million";

const MillionNodeCell = block(({ nodeId, load }: NodeCellProps) => {
  const level = getLoadLevel(load);

  return (
    <div
      className={`node node-${level}`}
      title={`Node ${nodeId} • ${load}% load`}
    />
  );
}) as ComponentType<NodeCellProps>;

// const MillionNodeCell = ({ nodeId, load }: NodeCellProps) => {
//   const level = getLoadLevel(load);

//   return (
//     <div
//       className={`node node-${level}`}
//       title={`Node ${nodeId} • ${load}% load`}
//     />
//   );
// };

const NodeMatrix = ({ nodeLoads, totalNodes }: NodeMatrixProps) => {
  return (
    <article className="card matrix-card">
      <div className="matrix-head">
        <p className="label">Node Matrix</p>
      </div>
      <p className="matrix-meta">{totalNodes.toLocaleString()} cells •</p>

      <div className="node-matrix">
        {
          <For each={nodeLoads}>
            {(load, index) => (
              <MillionNodeCell key={index} nodeId={index} load={load} />
            )}
          </For>
        }
      </div>
    </article>
  );
};

export default NodeMatrix;
