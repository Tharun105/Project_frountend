import React, { useState, useCallback } from "react";
import ReactFlow, {
  addEdge,
  MiniMap,
  Controls,
  Background,
} from "reactflow";
import "reactflow/dist/style.css";
import "./MindMap.css";

const MindMap = () => {
  const [nodes, setNodes] = useState([
    {
      id: "1",
      data: { label: "Main Idea" },
      position: { x: 250, y: 5 },
    },
  ]);

  const [edges, setEdges] = useState([]);

  // ✅ Function to handle new node addition
  const addNode = () => {
    const newNode = {
      id: `${nodes.length + 1}`,
      data: { label: `Node ${nodes.length + 1}` },
      position: { x: Math.random() * 400, y: Math.random() * 400 },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  // ✅ Handle connections between nodes
  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  return (
    <div className="mindmap-container">
      <h2>Mind Map Creator</h2>
      <button onClick={addNode} className="add-node-btn">
        + Add Node
      </button>

      <div className="mindmap">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onConnect={onConnect}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
};

export default MindMap;
