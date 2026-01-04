import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

export const useStore = create((set, get) => ({
  // =========================
  // STATE
  // =========================
  past: [],
  nodes: [],
  edges: [],
  nodeIDs: {},

  // =========================
  // SAVE HISTORY (UNDO)
  // =========================
  saveHistory: () => {
    const { past, nodes, edges } = get();
    set({
      past: [...past, { nodes, edges }],
    });
  },

  // =========================
  // UNDO
  // =========================
  undo: () => {
    const { past } = get();
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    set({
      nodes: previous.nodes,
      edges: previous.edges,
      past: past.slice(0, -1),
    });
  },

  // =========================
  // NODE ID GENERATOR
  // =========================
  getNodeID: (type) => {
    const nodeIDs = { ...get().nodeIDs };
    nodeIDs[type] = (nodeIDs[type] || 0) + 1;
    set({ nodeIDs });
    return `${type}-${nodeIDs[type]}`;
  },

  // =========================
  // ADD NODE
  // =========================
  addNode: (node) => {
    get().saveHistory();
    set({
      nodes: [...get().nodes, node],
    });
  },

  // =========================
  // NODE CHANGES
  // =========================
  onNodesChange: (changes) => {
    get().saveHistory();
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  // =========================
  // EDGE CHANGES
  // =========================
  onEdgesChange: (changes) => {
    get().saveHistory();
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  // =========================
  // CONNECT NODES
  // =========================
  onConnect: (connection) => {
    get().saveHistory();
    set({
      edges: addEdge(
        {
          ...connection,
          type: "smoothstep",
          animated: true,
          markerEnd: {
            type: MarkerType.Arrow,
            width: 20,
            height: 20,
          },
        },
        get().edges
      ),
    });
  },

  // =========================
  // ✅ REQUIRED FOR PART 3
  // =========================
  updateNodeField: (nodeId, field, value) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? {
            ...node,
            data: {
              ...node.data,
              [field]: value,
            },
          }
          : node
      ),
    });
  },
}));
