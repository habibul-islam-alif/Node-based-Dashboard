import { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  useReactFlow,
  MarkerType,
  type Node,
  type BuiltInEdge,
  type NodeTypes,
} from '@xyflow/react';

import EntryPointNode from './nodes/EntryPointNode';
import StatusPillNode from './nodes/StatusPillNode';
import PlusNode from './nodes/PlusNode';
import AttributeNode from './nodes/AttributeNode';
import AppAddNode from './nodes/AppAddNode';
import TaskQueueNode from './nodes/TaskQueueNode';
import TextLabelNode from './nodes/TextLabelNode';
import AddTriggerNode from './nodes/AddTriggerNode';
import ActionBlockNode from './nodes/ActionBlockNode';
import LiveProcessingNode from './nodes/LiveProcessingNode';
import ExtendedToolsNode from './nodes/ExtendedToolsNode';

import FloatingToolbar from './FloatingToolbar';
import ZoomControls from './ZoomControls';

const nodeTypes: NodeTypes = {
  entryPoint: EntryPointNode,
  statusPillOrange: StatusPillNode,
  statusPillGreen: StatusPillNode,
  plusNode: PlusNode,
  attributeNode: AttributeNode,
  appAdd: AppAddNode,
  taskQueue: TaskQueueNode,
  textLabel: TextLabelNode,
  addTrigger: AddTriggerNode,
  actionBlock: ActionBlockNode,
  liveProcessing: LiveProcessingNode,
  extendedTools: ExtendedToolsNode,
};

const initialNodes: Node[] = [
  // --- TOP TEXT LABEL ---
  {
    id: 'submission-text',
    type: 'textLabel',
    position: { x: 370, y: 30 },
    data: { label: '5 New Submissions Task' },
  },

  // --- COLUMN 1: LEFT ENTRY & ATTRIBUTES ---
  {
    id: 'node-entry',
    type: 'entryPoint',
    position: { x: 120, y: 95.5 },
    data: { selected: 'direct' },
  },
  {
    id: 'attr-due',
    type: 'attributeNode',
    position: { x: 140, y: 400 },
    data: { label: 'Due date', icon: 'calendar' },
  },
  {
    id: 'attr-assignee',
    type: 'attributeNode',
    position: { x: 210, y: 400 },
    data: { label: 'Assignee', icon: 'user' },
  },
  {
    id: 'attr-team',
    type: 'attributeNode',
    position: { x: 280, y: 400 },
    data: { label: 'Add team', icon: 'users' },
  },
  {
    id: 'attr-priority',
    type: 'attributeNode',
    position: { x: 350, y: 400 },
    data: { label: 'Priority', icon: 'flag' },
  },
  {
    id: 'node-app-add',
    type: 'appAdd',
    position: { x: 140, y: 500 },
    data: {},
  },

  // --- COLUMN 2: CENTRAL SPINE ---
  {
    id: 'node-add-trigger',
    type: 'addTrigger',
    position: { x: 572, y: 20 },
    data: {},
  },
  {
    id: 'node-task-queue',
    type: 'taskQueue',
    position: { x: 572, y: 180 },
    data: {},
  },
  {
    id: 'plus-mid-1',
    type: 'plusNode',
    position: { x: 584, y: 310 },
    data: {},
  },
  {
    id: 'status-orange',
    type: 'statusPillOrange',
    position: { x: 505, y: 380 },
    data: { variant: 'orange', count: 3, label: 'Task Needs Review' },
  },
  {
    id: 'mid-team-sync',
    type: 'attributeNode',
    position: { x: 480, y: 470 },
    data: { label: 'Team Sync', icon: 'sync' },
  },
  {
    id: 'mid-assignee',
    type: 'attributeNode',
    position: { x: 580, y: 470 },
    data: { label: 'Assignee', icon: 'user' },
  },
  {
    id: 'mid-metadata',
    type: 'attributeNode',
    position: { x: 670, y: 470 },
    data: { label: 'Data Metadata', icon: 'database' },
  },
  {
    id: 'status-green-center',
    type: 'statusPillGreen',
    position: { x: 515, y: 600 },
    data: { variant: 'green', count: 12, label: 'Tasks Finalized' },
  },
  {
    id: 'exec-finish',
    type: 'actionBlock',
    position: { x: 410, y: 598 },
    data: { variant: 'finish' },
  },
  {
    id: 'exec-export',
    type: 'actionBlock',
    position: { x: 730, y: 598 },
    data: { variant: 'export' },
  },
  {
    id: 'plus-mid-2',
    type: 'plusNode',
    position: { x: 584, y: 660 },
    data: { variant: 'blue' },
  },

  // --- COLUMN 3: RIGHT LIVE OPERATIONS ---
  {
    id: 'node-live-processing',
    type: 'liveProcessing',
    position: { x: 900, y: 300 },
    data: {},
  },
  {
    id: 'collab-team',
    type: 'attributeNode',
    position: { x: 885, y: 420 },
    data: { label: 'Team Collaboration', icon: 'users' },
  },
  {
    id: 'collab-comment',
    type: 'attributeNode',
    position: { x: 898, y: 540 },
    data: { label: 'Add Comment', icon: 'message' },
  },
  {
    id: 'node-extended-tools',
    type: 'extendedTools',
    position: { x: 912, y: 660 },
    data: {},
  },
];

const initialEdges: BuiltInEdge[] = [
  // --- BLUE ENTRY FLOWS (WITH ROUNDED BORDER RADIUS) ---
  {
    id: 'e-entry-queue',
    source: 'node-entry',
    sourceHandle: 'right',
    target: 'node-task-queue',
    targetHandle: 'left',
    type: 'smoothstep',
    pathOptions: { borderRadius: 32 },
    style: { stroke: '#0073F6', strokeDasharray: '5 5' },
  },
  {
    id: 'e-entry-due',
    source: 'node-entry',
    sourceHandle: 'left',
    target: 'attr-due',
    targetHandle: 'left',
    type: 'smoothstep',
    pathOptions: { borderRadius: 32 },
    style: { stroke: '#0073F6', strokeDasharray: '5 5' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#0073F6', width: 10, height: 10 },
  },
  {
    id: 'e-entry-appadd',
    source: 'node-entry',
    sourceHandle: 'left',
    target: 'node-app-add',
    targetHandle: 'left',
    type: 'smoothstep',
    pathOptions: { borderRadius: 32 },
    style: { stroke: '#0073F6', strokeDasharray: '5 5' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#0073F6', width: 10, height: 10 },
  },
  {
    id: 'e-submission-trigger',
    source: 'submission-text',
    sourceHandle: 'right',
    target: 'node-add-trigger',
    targetHandle: 'left',
    type: 'straight',
    style: { stroke: '#0073F6', strokeWidth: 1.5, strokeDasharray: '5 5' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#0073F6', width: 10, height: 10 },
  },

  // --- GREY HORIZONTAL ATTRIBUTE ARROWS ---
  {
    id: 'e-due-assignee',
    source: 'attr-due',
    sourceHandle: 'right',
    target: 'attr-assignee',
    targetHandle: 'left',
    type: 'straight',
    style: { stroke: '#94A3B8', strokeDasharray: '4 4' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#94A3B8', width: 10, height: 10 },
  },
  {
    id: 'e-assignee-team',
    source: 'attr-assignee',
    sourceHandle: 'right',
    target: 'attr-team',
    targetHandle: 'left',
    type: 'straight',
    style: { stroke: '#94A3B8', strokeDasharray: '4 4' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#94A3B8', width: 10, height: 10 },
  },
  {
    id: 'e-team-priority',
    source: 'attr-team',
    sourceHandle: 'right',
    target: 'attr-priority',
    targetHandle: 'left',
    type: 'straight',
    style: { stroke: '#94A3B8', strokeDasharray: '4 4' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#94A3B8', width: 10, height: 10 },
  },

  // --- CENTER SPINE FLOW ---
  {
    id: 'e-trigger-queue',
    source: 'node-add-trigger',
    sourceHandle: 'bottom',
    target: 'node-task-queue',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#0073F6', strokeDasharray: '5 5' },
  },
  {
    id: 'e-queue-plus1',
    source: 'node-task-queue',
    sourceHandle: 'bottom',
    target: 'plus-mid-1',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#FF8A00', strokeDasharray: '5 5' },
  },
  {
    id: 'e-plus1-orange',
    source: 'plus-mid-1',
    sourceHandle: 'bottom',
    target: 'status-orange',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#FF8A00', strokeDasharray: '5 5' },
  },

  // --- CURVED SUB-TREE BRANCHES FROM ORANGE PILL ---
 {
    id: 'e-orange-teamsync',
    source: 'status-orange',
    sourceHandle: 'bottom',
    target: 'mid-team-sync',
    targetHandle: 'top',
    type: 'default', // Bezier curve for smooth organic arch
    style: { stroke: '#0073F6', strokeDasharray: '4 4' },
  },
  {
    id: 'e-orange-assignee',
    source: 'status-orange',
    sourceHandle: 'bottom',
    target: 'mid-assignee',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#FF8A00', strokeDasharray: '4 4' },
  },
  {
    id: 'e-orange-metadata',
    source: 'status-orange',
    sourceHandle: 'bottom',
    target: 'mid-metadata',
    targetHandle: 'top',
    type: 'default', // Bezier curve for smooth organic arch
    style: { stroke: '#94A3B8', strokeDasharray: '4 4' },
  },

  // Single Vertical Line from Assignee down into Green Pill
  {
    id: 'e-assignee-green',
    source: 'mid-assignee',
    sourceHandle: 'bottom',
    target: 'status-green-center',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#94A3B8', strokeDasharray: '4 4' },
  },

  // Bottom Execution Flanking
  {
    id: 'e-green-finish',
    source: 'status-green-center',
    sourceHandle: 'left',
    target: 'exec-finish',
    targetHandle: 'right',
    type: 'straight',
    style: { stroke: '#94A3B8', strokeDasharray: '4 4' },
  },
  {
    id: 'e-green-export',
    source: 'status-green-center',
    sourceHandle: 'right',
    target: 'exec-export',
    targetHandle: 'left',
    type: 'straight',
    style: { stroke: '#94A3B8', strokeDasharray: '4 4' },
  },
  {
    id: 'e-green-plus2',
    source: 'status-green-center',
    sourceHandle: 'bottom',
    target: 'plus-mid-2',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#00A843', strokeDasharray: '5 5' },
  },

  // --- GREEN LIVE OPERATIONS FLOW (WITH ROUNDED BORDER RADIUS) ---
  {
    id: 'e-queue-live',
    source: 'node-task-queue',
    sourceHandle: 'right',
    target: 'node-live-processing',
    targetHandle: 'top',
    type: 'smoothstep',
    pathOptions: { borderRadius: 32 },
    style: { stroke: '#00A843', strokeDasharray: '5 5' },
  },
  {
    id: 'e-live-collab',
    source: 'node-live-processing',
    sourceHandle: 'bottom',
    target: 'collab-team',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#00A843', strokeDasharray: '5 5' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#00A843', width: 12, height: 12 },
  },
  {
    id: 'e-collab-comment',
    source: 'collab-team',
    sourceHandle: 'bottom',
    target: 'collab-comment',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#00A843', strokeDasharray: '5 5' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#00A843', width: 12, height: 12 },
  },
  {
    id: 'e-comment-tools',
    source: 'collab-comment',
    sourceHandle: 'bottom',
    target: 'node-extended-tools',
    targetHandle: 'top',
    type: 'straight',
    style: { stroke: '#00A843', strokeDasharray: '5 5' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#00A843', width: 12, height: 12 },
  },
];

function CanvasInner() {
  const { zoomIn, zoomOut, setViewport } = useReactFlow();
  const [zoom, setZoom] = useState(1);

  const handleZoomIn = useCallback(() => {
    zoomIn({ duration: 200 });
  }, [zoomIn]);

  const handleZoomOut = useCallback(() => {
    zoomOut({ duration: 200 });
  }, [zoomOut]);

  // Keep the displayed zoom % in sync with the actual viewport zoom on every change
  // (scroll wheel, +/- buttons, drag-pan, programmatic setViewport, etc.)
  const handleMove = useCallback((_event: MouseEvent | TouchEvent | null, viewport: { x: number; y: number; zoom: number }) => {
    setZoom(viewport.zoom);
  }, []);

  const handleReset = useCallback(() => {
    setViewport({ x: 0, y: 0, zoom: 1 }, { duration: 250 });
    setZoom(1);
  }, [setViewport]);

  const memoNodes = useMemo(() => initialNodes, []);
  const memoEdges = useMemo(() => initialEdges, []);

  return (
    <div className="relative flex-1 h-full overflow-hidden bg-[#F8F9FA]">
      <ReactFlow
        nodes={memoNodes}
        edges={memoEdges}
        nodeTypes={nodeTypes}
        minZoom={0.4}
        maxZoom={1.6}
        proOptions={{ hideAttribution: true }}
        nodesDraggable
        nodesConnectable={false}
        elementsSelectable
        defaultEdgeOptions={{ type: 'straight' }}
        onMove={handleMove}
      >
        <Background
          id="dot-bg"
          variant={BackgroundVariant.Dots}
          gap={22}
          size={0} // Hide default dots
          color="transparent"
        />
        {/* Custom SVG Colon Matrix Pattern */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <pattern
            id="colon-matrix"
            x="0"
            y="0"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <text
              x="8"
              y="16"
              fill="#cbd5e1"
              fontSize="12"
              fontFamily="monospace"
              fontWeight="bold"
            >
              :
            </text>
          </pattern>
          <rect width="100%" height="100%" fill="url(#colon-matrix)" />
        </svg>
      </ReactFlow>

      <FloatingToolbar />
      <ZoomControls
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
      />
    </div>
  );
}

export default function Canvas() {
  return (
    <ReactFlowProvider>
      <CanvasInner />
    </ReactFlowProvider>
  );
}