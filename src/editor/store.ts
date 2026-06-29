import { create } from "zustand";
import {
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from "@xyflow/react";
import type { BlockType } from "@/nodes/registry";

export interface WorkflowNodeData {
  type: BlockType;
  config: Record<string, unknown>;
  label?: string;
  [key: string]: unknown;
}

interface EditorState {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;

  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;

  addNode: (type: BlockType, position: { x: number; y: number }) => void;
  updateNodeConfig: (nodeId: string, config: Record<string, unknown>) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
}

let nodeIdCounter = 0;
function nextNodeId(): string {
  nodeIdCounter += 1;
  return `node_${nodeIdCounter}`;
}

let edgeIdCounter = 0;
function nextEdgeId(): string {
  edgeIdCounter += 1;
  return `edge_${edgeIdCounter}`;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes) as Node<WorkflowNodeData>[],
    });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) as Edge[] });
  },

  onConnect: (connection) => {
    const newEdge: Edge = {
      id: nextEdgeId(),
      source: connection.source,
      target: connection.target,
      sourceHandle: connection.sourceHandle ?? null,
      targetHandle: connection.targetHandle ?? null,
    };
    set({ edges: addEdge(newEdge, get().edges) });
  },

  addNode: (type, position) => {
    const id = nextNodeId();
    const newNode: Node<WorkflowNodeData> = {
      id,
      type,
      position,
      data: { type, config: {}, label: type },
    };
    set({ nodes: [...get().nodes, newNode] });
  },

  updateNodeConfig: (nodeId, config) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, config } }
          : node
      ),
    });
  },

  setSelectedNodeId: (nodeId) => {
    set({ selectedNodeId: nodeId });
  },
}));
