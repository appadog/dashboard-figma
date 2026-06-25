import {
  useCallback,
  useState,
  useMemo,
  useEffect,
  useRef,
} from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  NodeTypes,
  useNodesState,
  useEdgesState,
  ConnectionLineType,
  Panel,
  Handle,
  Position,
  useNodesInitialized,
  useReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import styled from "styled-components";
import {
  Play,
  CheckCircle,
  MessageSquare,
  Database,
  Brain,
  Zap,
  FileText,
  Settings,
  GitBranch,
  Cpu,
  Diamond,
} from "lucide-react";
import { getLayoutDagre } from "../utils/layoutUtils";

const FlowWrapper = styled.div`
  width: 100%;
  height: 100%;
  background-color: #fafbfc;
  border: 1px solid #e1e4e8;
  border-radius: 8px;
  overflow: hidden;
  position: relative;

  .react-flow__node {
    cursor: pointer;
  }

  .react-flow__node.selected {
    box-shadow: none !important;
  }

  .react-flow__controls {
    background-color: white;
    border: 1px solid #e1e4e8;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .react-flow__controls-button {
    background-color: white;
    border-bottom: 1px solid #e1e4e8;
    padding: 8px;
    transition: all 0.2s;

    &:hover {
      background-color: #f6f8fa;
    }

    svg {
      fill: #24292e;
    }
  }

  .react-flow__minimap {
    background-color: white;
    border: 1px solid #e1e4e8;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .react-flow__background {
    background-color: #fafbfc;
  }

  .react-flow__edge-path {
    stroke: #9ca3af;
    stroke-width: 2.5;
  }

  .react-flow__edge.selected .react-flow__edge-path {
    stroke: #009178;
    stroke-width: 3;
  }

  .react-flow__handle {
    width: 10px;
    height: 10px;
    background-color: white;
    border: 2px solid #9ca3af;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .react-flow__node:hover .react-flow__handle {
    opacity: 1;
  }

  .react-flow__handle:hover {
    background-color: #009178;
    border-color: #009178;
  }
`;

// AI Workflow 노드 스타일 정의 (n8n 스타일)
const AINodeContainer = styled.div<{
  $selected?: boolean;
  $color: string;
  $bgColor: string;
}>`
  padding: 12px 10px 10px 10px;
  background: white;
  border: 2px solid
    ${(props) => (props.$selected ? props.$color : "#e1e4e8")};
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  min-width: 140px;
  max-width: 160px;
  transition: all 0.2s ease;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  &:hover {
    border-color: ${(props) => props.$color};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }

  .node-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    background: linear-gradient(
      135deg,
      ${(props) => props.$color}15 0%,
      ${(props) => props.$color}25 100%
    );
    border-radius: 14px;
    color: ${(props) => props.$color};
    flex-shrink: 0;
  }

  .node-label {
    font-size: 15px;
    font-weight: 600;
    color: #24292e;
    line-height: 1.4;
    text-align: center;
    word-break: break-word;
    max-width: 100%;
  }
`;

const NodeDetailPanel = styled.div`
  width: 280px;
  background-color: white;
  border: 1px solid #e1e4e8;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e1e4e8;

    h3 {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: #24292e;
    }

    button {
      background: none;
      border: none;
      cursor: pointer;
      color: #6a737d;
      font-size: 18px;
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      transition: all 0.2s;

      &:hover {
        background-color: #f6f8fa;
        color: #24292e;
      }
    }
  }

  .detail-item {
    margin-bottom: 10px;

    .label {
      font-size: 11px;
      color: #6a737d;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }

    .value {
      font-size: 13px;
      color: #24292e;
      font-weight: 500;
    }
  }
`;

interface FlowComponentProps {
  graphInfo: {
    nodes: Node[];
    edges: Edge[];
  };
  onNodeClick?: (node: Node | null) => void;
  selectedNode?: Node | null;
}

// 노드 타입별 설정
const nodeConfig = {
  start: {
    icon: Play,
    color: "#059669",
    bgColor: "#059669",
    label: "Start",
  },
  end: {
    icon: CheckCircle,
    color: "#DC2626",
    bgColor: "#DC2626",
    label: "End",
  },
  prompt: {
    icon: MessageSquare,
    color: "#2563EB",
    bgColor: "#2563EB",
    label: "Prompt",
  },
  retrieval: {
    icon: Database,
    color: "#7C3AED",
    bgColor: "#7C3AED",
    label: "Retrieval",
  },
  llm: {
    icon: Brain,
    color: "#D97706",
    bgColor: "#D97706",
    label: "LLM",
  },
  processor: {
    icon: Zap,
    color: "#0891B2",
    bgColor: "#0891B2",
    label: "Processor",
  },
  validator: {
    icon: Settings,
    color: "#DB2777",
    bgColor: "#DB2777",
    label: "Validator",
  },
  source: {
    icon: FileText,
    color: "#059669",
    bgColor: "#059669",
    label: "Source",
  },
  sink: {
    icon: CheckCircle,
    color: "#4F46E5",
    bgColor: "#4F46E5",
    label: "Sink",
  },
  condition: {
    icon: Diamond,
    color: "#F59E0B",
    bgColor: "#F59E0B",
    label: "Condition",
  },
  processing: {
    icon: Cpu,
    color: "#10B981",
    bgColor: "#10B981",
    label: "Processing",
  },
  process: {
    icon: Zap,
    color: "#8B5CF6",
    bgColor: "#8B5CF6",
    label: "Process",
  },
  diamond: {
    icon: Diamond,
    color: "#FF9900",
    bgColor: "#FF9900",
    label: "Diamond",
  },
};

// AI 워크플로우 커스텀 노드
const AIWorkflowNode = ({ data, selected }: any) => {
  const nodeType = data.type || "processor";
  const config =
    nodeConfig[nodeType as keyof typeof nodeConfig] ||
    nodeConfig.processor;
  const IconComponent = config.icon;

  return (
    <AINodeContainer
      $selected={selected}
      $color={config.color}
      $bgColor={config.bgColor}
    >
      {/* 상하좌우 4방향 Handle */}
      <Handle
        type="source"
        position={Position.Top}
        id="top"
        style={{
          background: config.color,
          width: 10,
          height: 10,
          border: "2px solid white",
        }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        style={{
          background: config.color,
          width: 10,
          height: 10,
          border: "2px solid white",
        }}
      />
      <div className="node-icon">
        <IconComponent size={32} />
      </div>
      <div className="node-label">
        {data.label || config.label}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        style={{
          background: config.color,
          width: 10,
          height: 10,
          border: "2px solid white",
        }}
      />
      <Handle
        type="target"
        position={Position.Bottom}
        id="bottom"
        style={{
          background: config.color,
          width: 10,
          height: 10,
          border: "2px solid white",
        }}
      />
    </AINodeContainer>
  );
};

// nodeTypes를 컴포넌트 외부에 정의
const nodeTypes: NodeTypes = {
  default: AIWorkflowNode,
  aiWorkflow: AIWorkflowNode,
};

// 자동 레이아웃을 위한 내부 컴포넌트
function FlowContent({
  nodes,
  edges,
  setNodes,
  setEdges,
  selectedNode,
  handleCloseDetail,
}: {
  nodes: Node[];
  edges: Edge[];
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  selectedNode: Node | null;
  handleCloseDetail: () => void;
}) {
  const nodesInitialized = useNodesInitialized();
  const { fitView, getNodes } = useReactFlow();
  const layoutAppliedRef = useRef(false);

  // 노드가 초기화되고 measured된 후 자동 레이아웃 적용
  useEffect(() => {
    // 이미 레이아웃을 적용했거나, 노드가 초기화되지 않았으면 스킵
    if (
      layoutAppliedRef.current ||
      !nodesInitialized ||
      nodes.length === 0
    ) {
      return;
    }

    // 노드들이 실제로 측정되었는지 확인 (measured가 있는지)
    const currentNodes = getNodes();
    const allMeasured = currentNodes.every(
      (node) => node.measured?.width && node.measured?.height,
    );

    if (!allMeasured) {
      return;
    }

    // 레이아웃 적용
    console.log("Applying auto layout...");
    const layouted = getLayoutDagre(currentNodes, edges);

    setNodes(layouted.nodes);
    setEdges(layouted.edges);

    // 레이아웃 적용 후 fitView
    requestAnimationFrame(() => {
      fitView({ padding: 0.2, maxZoom: 1.5, duration: 300 });
    });

    layoutAppliedRef.current = true;
  }, [
    nodesInitialized,
    nodes,
    edges,
    getNodes,
    setNodes,
    setEdges,
    fitView,
  ]);

  // graphInfo가 변경되면 레이아웃을 다시 적용할 수 있도록 리셋
  useEffect(() => {
    layoutAppliedRef.current = false;
  }, [nodes.length, edges.length]);

  return (
    <>
      <Background gap={16} size={1} color="#e1e4e8" />
      <Controls showInteractive={false} />
      <MiniMap
        nodeColor="#009178"
        maskColor="rgba(0, 0, 0, 0.1)"
        style={{
          backgroundColor: "white",
        }}
      />

      {/* 선택된 노드 상세 정보 패널 - 제거됨, 오른쪽 NodeInfo 탭에서 확인 */}
    </>
  );
}

export default function FlowComponent({
  graphInfo,
  onNodeClick,
  selectedNode: externalSelectedNode,
}: FlowComponentProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(
    graphInfo.nodes,
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    graphInfo.edges,
  );
  const [selectedNode, setSelectedNode] = useState<Node | null>(
    externalSelectedNode || null,
  );

  // props의 graphInfo가 변경되면 nodes와 edges 업데이트
  const handleNodesUpdate = useCallback(() => {
    setNodes(graphInfo.nodes);
  }, [graphInfo.nodes, setNodes]);

  const handleEdgesUpdate = useCallback(() => {
    setEdges(graphInfo.edges);
  }, [graphInfo.edges, setEdges]);

  // 초기 렌더링 시 업데이트
  useState(() => {
    handleNodesUpdate();
    handleEdgesUpdate();
  });

  // 노드 클릭 핸들러
  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setSelectedNode(node);
      onNodeClick?.(node);
    },
    [onNodeClick],
  );

  // Pane 클릭 시 선택 해제
  const handlePaneClick = useCallback(() => {
    setSelectedNode(null);
    onNodeClick?.(null);
  }, [onNodeClick]);

  // 디테일 패널 닫기
  const handleCloseDetail = useCallback(() => {
    setSelectedNode(null);
    onNodeClick?.(null);
  }, [onNodeClick]);

  // 노드 삭제 방지
  const handleNodesDelete = useCallback(() => {
    // 노드 삭제를 막음
    return false;
  }, []);

  // 노드 변경 시 삭제만 막기
  const handleNodesChangeCustom = useCallback(
    (changes: any[]) => {
      // 'remove' 타입의 변경사항을 필터링
      const filteredChanges = changes.filter(
        (change) => change.type !== "remove",
      );
      onNodesChange(filteredChanges);
    },
    [onNodesChange],
  );

  // 엣지 변경 시 삭제만 막기
  const handleEdgesChangeCustom = useCallback(
    (changes: any[]) => {
      // 'remove' 타입의 변경사항을 필터링
      const filteredChanges = changes.filter(
        (change) => change.type !== "remove",
      );
      onEdgesChange(filteredChanges);
    },
    [onEdgesChange],
  );

  return (
    <FlowWrapper>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChangeCustom}
        onEdgesChange={handleEdgesChangeCustom}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        onNodesDelete={handleNodesDelete}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        defaultEdgeOptions={{
          type: "smoothstep",
          animated: false,
          style: { stroke: "#009178", strokeWidth: 2 },
        }}
        fitView
        fitViewOptions={{
          padding: 0.2,
          maxZoom: 1.5,
        }}
        // Read-only 설정
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={true}
        // Zoom, Pan은 가능
        panOnDrag={true}
        zoomOnScroll={true}
        zoomOnPinch={true}
        zoomOnDoubleClick={true}
        minZoom={0.1}
        maxZoom={4}
      >
        <FlowContent
          nodes={nodes}
          edges={edges}
          setNodes={setNodes}
          setEdges={setEdges}
          selectedNode={selectedNode}
          handleCloseDetail={handleCloseDetail}
        />
      </ReactFlow>
    </FlowWrapper>
  );
}