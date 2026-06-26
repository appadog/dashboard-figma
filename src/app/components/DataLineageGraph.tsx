import {
  useCallback,
  useState,
  useEffect,
  useRef,
  useMemo,
} from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  type NodeTypes,
  type EdgeTypes,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  useNodesInitialized,
  useReactFlow,
  ReactFlowProvider,
  EdgeLabelRenderer,
  BaseEdge,
  getBezierPath,
  MarkerType,
  Panel,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import styled from "styled-components";
import { Search, X, BookOpen, RefreshCw } from "lucide-react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type OntKind = "abstractClass" | "class" | "instance";
type OntNs = "owl" | "ai" | "data" | "proc";
type EdgeKind = "subClassOf" | "instanceOf" | "objectProp";

interface OntNodeData extends Record<string, unknown> {
  iri: string;
  label: string;
  comment: string;
  kind: OntKind;
  ns: OntNs;
  superClass?: string;
  subClasses?: string[];
  instances?: string[];
  objProps?: {
    name: string;
    range: string;
    cardinality?: string;
  }[];
  dataProps?: { name: string; value: string }[];
}

interface OntEdgeData extends Record<string, unknown> {
  kind: EdgeKind;
  propName?: string;
  cardinality?: string;
}

// ─────────────────────────────────────────────
// Namespace palette
// ─────────────────────────────────────────────
const NS: Record<
  OntNs,
  { label: string; color: string; bg: string; border: string }
> = {
  owl: {
    label: "owl:",
    color: "#475569",
    bg: "#f8fafc",
    border: "#cbd5e1",
  },
  ai: {
    label: "ai:",
    color: "#7c3aed",
    bg: "#faf5ff",
    border: "#ddd6fe",
  },
  data: {
    label: "data:",
    color: "#0369a1",
    bg: "#eff6ff",
    border: "#bae6fd",
  },
  proc: {
    label: "proc:",
    color: "#065f46",
    bg: "#ecfdf5",
    border: "#6ee7b7",
  },
};

const EDGE_STYLE: Record<
  EdgeKind,
  { color: string; dash?: string; width: number }
> = {
  subClassOf: { color: "#334155", width: 2 },
  instanceOf: { color: "#7c3aed", dash: "6 3", width: 1.5 },
  objectProp: { color: "#0369a1", width: 1.5 },
};

// ─────────────────────────────────────────────
// Styled shells
// ─────────────────────────────────────────────
const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  position: relative;

  .react-flow__background {
    background-color: #f8fafc;
  }

  .react-flow__controls {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  .react-flow__controls-button {
    background: white;
    border-bottom: 1px solid #f1f5f9;
    &:hover {
      background: #f8fafc;
    }
    svg {
      fill: #475569;
    }
  }
  .react-flow__minimap {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  .react-flow__handle {
    opacity: 0;
  }
`;

// ─── Class node (pill / ellipse shape) ───
const ClassPill = styled.div<{
  $color: string;
  $bg: string;
  $border: string;
  $abstract: boolean;
  $selected: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 140px;
  max-width: 180px;
  padding: 10px 18px 8px;
  border-radius: 80px;
  background: ${(p) => p.$bg};
  border: ${(p) =>
    p.$abstract
      ? `2px dashed ${p.$color}`
      : `2px solid ${p.$selected ? p.$color : p.$border}`};
  box-shadow: ${(p) =>
    p.$selected
      ? `0 0 0 3px ${p.$color}30, 0 4px 14px rgba(0,0,0,0.1)`
      : "0 2px 6px rgba(0,0,0,0.06)"};
  cursor: pointer;
  transition: all 0.16s ease;
  position: relative;

  &:hover {
    border-color: ${(p) => p.$color};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    transform: translateY(-1px);
  }

  .iri {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.5px;
    color: ${(p) => p.$color};
    opacity: 0.8;
    text-transform: uppercase;
    margin-bottom: 2px;
  }

  .lbl {
    font-size: 12px;
    font-weight: 700;
    color: #0f172a;
    text-align: center;
    white-space: nowrap;
  }

  .abstract-tag {
    font-size: 8px;
    color: ${(p) => p.$color};
    opacity: 0.65;
    margin-top: 1px;
    font-style: italic;
  }
`;

// ─── Instance node (rounded rectangle) ───
const InstanceRect = styled.div<{
  $color: string;
  $bg: string;
  $border: string;
  $selected: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 120px;
  max-width: 160px;
  padding: 8px 14px 7px;
  border-radius: 6px;
  background: white;
  border: 1.5px solid
    ${(p) => (p.$selected ? p.$color : p.$border)};
  box-shadow: ${(p) =>
    p.$selected
      ? `0 0 0 3px ${p.$color}20, 0 2px 8px rgba(0,0,0,0.08)`
      : "0 1px 4px rgba(0,0,0,0.06)"};
  cursor: pointer;
  transition: all 0.16s ease;

  &:hover {
    border-color: ${(p) => p.$color};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .inst-tag {
    font-size: 9px;
    color: ${(p) => p.$color};
    font-style: italic;
    margin-bottom: 2px;
    opacity: 0.7;
  }

  .lbl {
    font-size: 11px;
    font-weight: 600;
    color: #1e293b;
    text-align: center;
  }

  .type-lbl {
    font-size: 9px;
    color: #94a3b8;
    margin-top: 2px;
  }
`;

// 4방향 handle 헬퍼 — 각 방향에 target/source 쌍
function FourWayHandles({ color }: { color: string }) {
  const s = {
    background: color,
    width: 8,
    height: 8,
    border: "2px solid white",
  };
  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
        id="t"
        style={s}
      />
      <Handle
        type="source"
        position={Position.Top}
        id="t-s"
        style={s}
      />
      <Handle
        type="target"
        position={Position.Bottom}
        id="b"
        style={s}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="b-s"
        style={s}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="l"
        style={s}
      />
      <Handle
        type="source"
        position={Position.Left}
        id="l-s"
        style={s}
      />
      <Handle
        type="target"
        position={Position.Right}
        id="r"
        style={s}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="r-s"
        style={s}
      />
    </>
  );
}

// ─── Custom nodes ───
function OntClassNode({
  data,
  selected,
}: {
  data: OntNodeData;
  selected: boolean;
}) {
  const ns = NS[data.ns];
  return (
    <div style={{ position: "relative" }}>
      <FourWayHandles color={ns.color} />
      <ClassPill
        $color={ns.color}
        $bg={ns.bg}
        $border={ns.border}
        $abstract={data.kind === "abstractClass"}
        $selected={selected}
      >
        <span className="iri">{data.iri}</span>
        <span className="lbl">{data.label}</span>
        {data.kind === "abstractClass" && (
          <span className="abstract-tag">abstract</span>
        )}
      </ClassPill>
    </div>
  );
}

function OntInstanceNode({
  data,
  selected,
}: {
  data: OntNodeData;
  selected: boolean;
}) {
  const ns = NS[data.ns];
  return (
    <div style={{ position: "relative" }}>
      <FourWayHandles color={ns.color} />
      <InstanceRect
        $color={ns.color}
        $bg={ns.bg}
        $border={ns.border}
        $selected={selected}
      >
        <span className="inst-tag">instance</span>
        <span className="lbl">{data.label}</span>
        {data.dataProps?.[0] && (
          <span className="type-lbl">
            {data.dataProps[0].value}
          </span>
        )}
      </InstanceRect>
    </div>
  );
}

const nodeTypes: NodeTypes = {
  ontClass: OntClassNode as any,
  ontInstance: OntInstanceNode as any,
};

// ─────────────────────────────────────────────
// Custom edges
// ─────────────────────────────────────────────
function OntEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  markerEnd,
}: any) {
  const kind: EdgeKind = data?.kind ?? "subClassOf";
  const es = EDGE_STYLE[kind];
  const [path, mx, my] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        markerEnd={markerEnd}
        style={{
          stroke: es.color,
          strokeWidth: es.width,
          strokeDasharray: es.dash,
        }}
      />
      {data?.propName && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%,-50%) translate(${mx}px,${my}px)`,
              fontSize: 9,
              fontWeight: 700,
              color: es.color,
              background: "white",
              border: `1px solid ${es.color}40`,
              borderRadius: 4,
              padding: "1px 5px",
              pointerEvents: "none",
              whiteSpace: "nowrap",
              boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
            }}
          >
            {data.propName}
            {data.cardinality && (
              <span style={{ color: "#94a3b8", marginLeft: 3 }}>
                {data.cardinality}
              </span>
            )}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const edgeTypes: EdgeTypes = { ontEdge: OntEdge };

// ─────────────────────────────────────────────
// Radial layout — BFS from root outward
// ─────────────────────────────────────────────
const RADII = [0, 300, 580, 860, 1120];
const MIN_GAP = 0.18;

// Given the vector from source node to target node,
// pick which side of each node the edge should use.
function bestHandlePair(
  src: { x: number; y: number },
  tgt: { x: number; y: number },
) {
  const dx = tgt.x - src.x;
  const dy = tgt.y - src.y;
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (ax >= ay) {
    return dx >= 0
      ? { sourceHandle: "r-s", targetHandle: "l" } // target is to the right
      : { sourceHandle: "l-s", targetHandle: "r" }; // target is to the left
  } else {
    return dy >= 0
      ? { sourceHandle: "b-s", targetHandle: "t" } // target is below
      : { sourceHandle: "t-s", targetHandle: "b" }; // target is above
  }
}

function computeRadialLayout(
  nodes: Node[],
  edges: Edge[],
): { nodes: Node[]; edges: Edge[] } {
  // Build parent→children from hierarchy edges (e.source=child, e.target=parent)
  const childrenOf = new Map<string, string[]>();
  nodes.forEach((n) => childrenOf.set(n.id, []));

  const allChildIds = new Set<string>();
  edges.forEach((e) => {
    const kind = (e.data as OntEdgeData)?.kind;
    if (kind === "subClassOf" || kind === "instanceOf") {
      const list = childrenOf.get(e.target);
      if (list && !list.includes(e.source)) list.push(e.source);
      allChildIds.add(e.source);
    }
  });

  const rootId = nodes.find((n) => !allChildIds.has(n.id))?.id;
  if (!rootId) return { nodes, edges };

  // Leaf-count for proportional sector allocation
  const leafCountOf = new Map<string, number>();
  function countLeaves(
    id: string,
    visited = new Set<string>(),
  ): number {
    if (visited.has(id)) return 1;
    visited.add(id);
    const children = childrenOf.get(id) ?? [];
    if (children.length === 0) {
      leafCountOf.set(id, 1);
      return 1;
    }
    const total = children.reduce(
      (s, c) => s + countLeaves(c, visited),
      0,
    );
    leafCountOf.set(id, total);
    return total;
  }
  countLeaves(rootId);

  const positions = new Map<string, { x: number; y: number }>();

  function place(
    id: string,
    depth: number,
    lo: number,
    hi: number,
  ) {
    const r = RADII[Math.min(depth, RADII.length - 1)];
    const mid = (lo + hi) / 2;
    positions.set(id, {
      x: depth === 0 ? 0 : r * Math.cos(mid),
      y: depth === 0 ? 0 : r * Math.sin(mid),
    });
    const children = childrenOf.get(id) ?? [];
    if (children.length === 0) return;
    const totalLeaves = leafCountOf.get(id) ?? 1;
    const padding = Math.min(
      MIN_GAP,
      (hi - lo) / (children.length * 6),
    );
    const usable = hi - lo - padding * (children.length - 1);
    let cursor = lo;
    children.forEach((cid) => {
      const span =
        usable * ((leafCountOf.get(cid) ?? 1) / totalLeaves);
      place(cid, depth + 1, cursor, cursor + span);
      cursor += span + padding;
    });
  }

  place(rootId, 0, -Math.PI, Math.PI);

  const laidNodes = nodes.map((n) => ({
    ...n,
    position: positions.get(n.id) ?? { x: 0, y: 0 },
  }));

  // Assign the best source/target handle for each edge based on node positions
  const laidEdges = edges.map((e) => {
    const srcPos = positions.get(e.source);
    const tgtPos = positions.get(e.target);
    if (!srcPos || !tgtPos) return e;
    const { sourceHandle, targetHandle } = bestHandlePair(
      srcPos,
      tgtPos,
    );
    return { ...e, sourceHandle, targetHandle };
  });

  return { nodes: laidNodes, edges: laidEdges };
}

// ─────────────────────────────────────────────
// Ontology data
// ─────────────────────────────────────────────
const P0 = { x: 0, y: 0 };

const ONT_NODES: Node[] = [
  // ── owl ──────────────────────────────────
  {
    id: "owl-thing",
    type: "ontClass",
    position: P0,
    data: {
      iri: "owl:Thing",
      label: "Thing",
      comment:
        "최상위 루트 클래스. 모든 개체(Individual)가 속하는 클래스.",
      kind: "abstractClass",
      ns: "owl",
    } satisfies OntNodeData,
  },

  // ── ai namespace ─────────────────────────
  {
    id: "ai-entity",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:Entity",
      label: "AI Entity",
      comment:
        "플랫폼에서 관리되는 AI 관련 개체의 상위 클래스.",
      kind: "abstractClass",
      ns: "ai",
      subClasses: ["ai:Model", "ai:Pipeline"],
    } satisfies OntNodeData,
  },
  {
    id: "ai-model",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:Model",
      label: "Model",
      comment: "추론·임베딩·리랭킹 등 AI 모델의 기반 클래스.",
      kind: "abstractClass",
      ns: "ai",
      subClasses: [
        "ai:LLM",
        "ai:EmbeddingModel",
        "ai:RerankModel",
      ],
    } satisfies OntNodeData,
  },
  {
    id: "ai-pipeline",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:Pipeline",
      label: "Pipeline",
      comment: "순차 처리 단계를 묶는 파이프라인 추상 클래스.",
      kind: "abstractClass",
      ns: "ai",
      subClasses: ["ai:RAGPipeline", "ai:IngestionPipeline"],
    } satisfies OntNodeData,
  },
  {
    id: "ai-llm",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:LLM",
      label: "LLM",
      comment:
        "대형 언어 모델(Large Language Model). 텍스트 생성 담당.",
      kind: "class",
      ns: "ai",
      instances: ["gpt4o", "claude3"],
      objProps: [
        {
          name: "usedBy",
          range: "ai:RAGPipeline",
          cardinality: "0..*",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "ai-emb",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:EmbeddingModel",
      label: "Embedding Model",
      comment: "텍스트를 고차원 벡터로 변환하는 인코더 모델.",
      kind: "class",
      ns: "ai",
      instances: ["textEmb3"],
      objProps: [
        {
          name: "encodes",
          range: "data:Chunk",
          cardinality: "0..*",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "ai-rerank",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:RerankModel",
      label: "Rerank Model",
      comment: "검색 결과를 의미 기반으로 재순위화하는 모델.",
      kind: "class",
      ns: "ai",
    } satisfies OntNodeData,
  },
  {
    id: "ai-rag",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:RAGPipeline",
      label: "RAG Pipeline",
      comment:
        "Retrieval-Augmented Generation 전체 파이프라인.",
      kind: "class",
      ns: "ai",
      objProps: [
        {
          name: "usesModel",
          range: "ai:LLM",
          cardinality: "1..1",
        },
        {
          name: "retrievesFrom",
          range: "data:VectorDB",
          cardinality: "1..*",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "ai-ingest",
    type: "ontClass",
    position: P0,
    data: {
      iri: "ai:IngestionPipeline",
      label: "Ingestion Pipeline",
      comment:
        "원본 데이터를 수집·분할·임베딩하여 저장소에 적재하는 파이프라인.",
      kind: "class",
      ns: "ai",
      objProps: [
        {
          name: "readFrom",
          range: "data:DataSource",
          cardinality: "1..*",
        },
        {
          name: "writesTo",
          range: "data:VectorDB",
          cardinality: "1..1",
        },
      ],
    } satisfies OntNodeData,
  },

  // ── data namespace ────────────────────────
  {
    id: "data-artifact",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:Artifact",
      label: "Data Artifact",
      comment:
        "플랫폼에서 생산·소비되는 모든 데이터 객체의 상위 클래스.",
      kind: "abstractClass",
      ns: "data",
      subClasses: [
        "data:DataSource",
        "data:Document",
        "data:Embedding",
        "data:Storage",
      ],
    } satisfies OntNodeData,
  },
  {
    id: "data-source",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:DataSource",
      label: "Data Source",
      comment:
        "원시 데이터를 공급하는 외부 시스템 또는 파일 저장소.",
      kind: "abstractClass",
      ns: "data",
      subClasses: [
        "data:Database",
        "data:FileStore",
        "data:APISource",
      ],
      objProps: [
        {
          name: "produces",
          range: "data:Document",
          cardinality: "0..*",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "data-doc",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:Document",
      label: "Document",
      comment: "수집된 개별 문서 단위. Chunk의 상위 개념.",
      kind: "class",
      ns: "data",
      subClasses: ["data:Chunk"],
      objProps: [
        {
          name: "hasChunk",
          range: "data:Chunk",
          cardinality: "0..*",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "data-emb-cls",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:Embedding",
      label: "Embedding",
      comment: "텍스트 청크로부터 생성된 고차원 벡터 표현.",
      kind: "class",
      ns: "data",
      objProps: [
        {
          name: "storedIn",
          range: "data:VectorDB",
          cardinality: "1..1",
        },
        {
          name: "derivedFrom",
          range: "data:Chunk",
          cardinality: "1..1",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "data-storage",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:Storage",
      label: "Storage",
      comment:
        "데이터를 영속적으로 보관하는 저장소 추상 클래스.",
      kind: "abstractClass",
      ns: "data",
      subClasses: ["data:VectorDB", "data:DocumentStore"],
    } satisfies OntNodeData,
  },
  {
    id: "data-db",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:Database",
      label: "Database",
      comment:
        "정형 데이터(RDBMS, NoSQL)를 저장하는 데이터베이스 소스.",
      kind: "class",
      ns: "data",
      instances: ["mysqlProd"],
    } satisfies OntNodeData,
  },
  {
    id: "data-file",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:FileStore",
      label: "File Store",
      comment:
        "PDF·DOCX·TXT 등 비정형 문서를 저장하는 파일 시스템.",
      kind: "class",
      ns: "data",
      instances: ["s3Docs"],
    } satisfies OntNodeData,
  },
  {
    id: "data-api",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:APISource",
      label: "API Source",
      comment:
        "REST/GraphQL 외부 API를 통해 실시간 데이터를 가져오는 소스.",
      kind: "class",
      ns: "data",
    } satisfies OntNodeData,
  },
  {
    id: "data-chunk",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:Chunk",
      label: "Chunk",
      comment:
        "Document를 의미 단위로 분할한 텍스트 조각. Embedding 생성의 입력.",
      kind: "class",
      ns: "data",
      objProps: [
        {
          name: "hasEmbedding",
          range: "data:Embedding",
          cardinality: "0..1",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "data-vdb",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:VectorDB",
      label: "Vector DB",
      comment:
        "Embedding 벡터를 저장하고 ANN(근사 최근접) 검색을 제공하는 DB.",
      kind: "class",
      ns: "data",
      instances: ["qdrantInst"],
      objProps: [
        {
          name: "contains",
          range: "data:Embedding",
          cardinality: "0..*",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "data-docstore",
    type: "ontClass",
    position: P0,
    data: {
      iri: "data:DocumentStore",
      label: "Document Store",
      comment:
        "원문 문서와 메타데이터를 저장하는 전문 검색(BM25) 저장소.",
      kind: "class",
      ns: "data",
      instances: ["esInst"],
    } satisfies OntNodeData,
  },

  // ── proc namespace ────────────────────────
  {
    id: "proc-op",
    type: "ontClass",
    position: P0,
    data: {
      iri: "proc:Operation",
      label: "Operation",
      comment: "파이프라인 내 원자적 처리 단계의 상위 클래스.",
      kind: "abstractClass",
      ns: "proc",
      subClasses: [
        "proc:Retrieval",
        "proc:Generation",
        "proc:Chunking",
      ],
    } satisfies OntNodeData,
  },
  {
    id: "proc-ret",
    type: "ontClass",
    position: P0,
    data: {
      iri: "proc:Retrieval",
      label: "Retrieval",
      comment:
        "사용자 쿼리를 벡터화하여 VectorDB에서 관련 Chunk를 검색하는 연산.",
      kind: "class",
      ns: "proc",
      objProps: [
        {
          name: "queriesStore",
          range: "data:VectorDB",
          cardinality: "1..*",
        },
        {
          name: "returns",
          range: "data:Chunk",
          cardinality: "0..*",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "proc-gen",
    type: "ontClass",
    position: P0,
    data: {
      iri: "proc:Generation",
      label: "Generation",
      comment:
        "검색된 컨텍스트와 사용자 질의를 LLM에 전달해 응답을 생성하는 연산.",
      kind: "class",
      ns: "proc",
      objProps: [
        {
          name: "useModel",
          range: "ai:LLM",
          cardinality: "1..1",
        },
        {
          name: "inputFrom",
          range: "proc:Retrieval",
          cardinality: "1..1",
        },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "proc-chunk",
    type: "ontClass",
    position: P0,
    data: {
      iri: "proc:Chunking",
      label: "Chunking",
      comment:
        "Document를 의미 단위 Chunk로 분할하는 전처리 연산.",
      kind: "class",
      ns: "proc",
      objProps: [
        {
          name: "produces",
          range: "data:Chunk",
          cardinality: "0..*",
        },
      ],
    } satisfies OntNodeData,
  },

  // ── Instances ─────────────────────────────
  {
    id: "inst-gpt4o",
    type: "ontInstance",
    position: P0,
    data: {
      iri: "ai:gpt4o",
      label: "GPT-4o",
      comment: "OpenAI GPT-4o 인스턴스. Azure 배포.",
      kind: "instance",
      ns: "ai",
      superClass: "ai-llm",
      dataProps: [
        { name: "provider", value: "OpenAI / Azure" },
        { name: "contextLength", value: "128K tokens" },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "inst-claude",
    type: "ontInstance",
    position: P0,
    data: {
      iri: "ai:claude3",
      label: "Claude 3.5",
      comment: "Anthropic Claude 3.5 Sonnet 인스턴스.",
      kind: "instance",
      ns: "ai",
      superClass: "ai-llm",
      dataProps: [
        { name: "provider", value: "Anthropic" },
        { name: "contextLength", value: "200K tokens" },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "inst-emb",
    type: "ontInstance",
    position: P0,
    data: {
      iri: "ai:textEmb3",
      label: "text-embedding-3",
      comment:
        "OpenAI text-embedding-3-large. 1536차원 임베딩 생성.",
      kind: "instance",
      ns: "ai",
      superClass: "ai-emb",
      dataProps: [
        { name: "dimension", value: "1536" },
        { name: "maxTokens", value: "8191" },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "inst-mysql",
    type: "ontInstance",
    position: P0,
    data: {
      iri: "data:mysqlProd",
      label: "MySQL Prod",
      comment: "운영 RDBMS. 사용자·문서 메타데이터 저장.",
      kind: "instance",
      ns: "data",
      superClass: "data-db",
      dataProps: [
        { name: "host", value: "rds.internal:3306" },
        { name: "version", value: "MySQL 8.0" },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "inst-s3",
    type: "ontInstance",
    position: P0,
    data: {
      iri: "data:s3Docs",
      label: "S3 Doc Store",
      comment: "S3 버킷 기반 PDF·DOCX 아카이브.",
      kind: "instance",
      ns: "data",
      superClass: "data-file",
      dataProps: [
        { name: "bucket", value: "s3://corp-docs/" },
        { name: "size", value: "340 GB" },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "inst-qdrant",
    type: "ontInstance",
    position: P0,
    data: {
      iri: "data:qdrantInst",
      label: "Qdrant v1.7",
      comment: "Qdrant 벡터 데이터베이스. HNSW 인덱스 사용.",
      kind: "instance",
      ns: "data",
      superClass: "data-vdb",
      dataProps: [
        { name: "collections", value: "6" },
        { name: "vectors", value: "84K" },
      ],
    } satisfies OntNodeData,
  },
  {
    id: "inst-es",
    type: "ontInstance",
    position: P0,
    data: {
      iri: "data:esInst",
      label: "Elasticsearch",
      comment: "Elasticsearch 8.12 전문 검색 인스턴스.",
      kind: "instance",
      ns: "data",
      superClass: "data-docstore",
      dataProps: [
        { name: "indices", value: "12" },
        { name: "docs", value: "18K" },
      ],
    } satisfies OntNodeData,
  },
];

// ─────────────────────────────────────────────
// Edges
// ─────────────────────────────────────────────
function mkSub(id: string, src: string, tgt: string): Edge {
  return {
    id,
    source: src,
    target: tgt,
    type: "ontEdge",
    data: { kind: "subClassOf" } satisfies OntEdgeData,
    markerEnd: {
      type: MarkerType.Arrow,
      color: EDGE_STYLE.subClassOf.color,
      width: 16,
      height: 16,
    },
    style: {
      stroke: EDGE_STYLE.subClassOf.color,
      strokeWidth: EDGE_STYLE.subClassOf.width,
    },
  };
}
function mkInst(id: string, src: string, tgt: string): Edge {
  return {
    id,
    source: src,
    target: tgt,
    type: "ontEdge",
    data: {
      kind: "instanceOf",
      propName: "rdf:type",
    } satisfies OntEdgeData,
    markerEnd: {
      type: MarkerType.Arrow,
      color: EDGE_STYLE.instanceOf.color,
      width: 14,
      height: 14,
    },
    style: {
      stroke: EDGE_STYLE.instanceOf.color,
      strokeWidth: EDGE_STYLE.instanceOf.width,
      strokeDasharray: EDGE_STYLE.instanceOf.dash,
    },
  };
}
function mkProp(
  id: string,
  src: string,
  tgt: string,
  name: string,
  card?: string,
): Edge {
  return {
    id,
    source: src,
    target: tgt,
    type: "ontEdge",
    data: {
      kind: "objectProp",
      propName: name,
      cardinality: card,
    } satisfies OntEdgeData,
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: EDGE_STYLE.objectProp.color,
      width: 12,
      height: 12,
    },
    style: {
      stroke: EDGE_STYLE.objectProp.color,
      strokeWidth: EDGE_STYLE.objectProp.width,
    },
  };
}

const ONT_EDGES: Edge[] = [
  // subClassOf hierarchy
  mkSub("s01", "ai-entity", "owl-thing"),
  mkSub("s02", "data-artifact", "owl-thing"),
  mkSub("s03", "proc-op", "owl-thing"),
  mkSub("s04", "ai-model", "ai-entity"),
  mkSub("s05", "ai-pipeline", "ai-entity"),
  mkSub("s06", "data-source", "data-artifact"),
  mkSub("s07", "data-doc", "data-artifact"),
  mkSub("s08", "data-emb-cls", "data-artifact"),
  mkSub("s09", "data-storage", "data-artifact"),
  mkSub("s10", "proc-ret", "proc-op"),
  mkSub("s11", "proc-gen", "proc-op"),
  mkSub("s12", "proc-chunk", "proc-op"),
  mkSub("s13", "ai-llm", "ai-model"),
  mkSub("s14", "ai-emb", "ai-model"),
  mkSub("s15", "ai-rerank", "ai-model"),
  mkSub("s16", "ai-rag", "ai-pipeline"),
  mkSub("s17", "ai-ingest", "ai-pipeline"),
  mkSub("s18", "data-db", "data-source"),
  mkSub("s19", "data-file", "data-source"),
  mkSub("s20", "data-api", "data-source"),
  mkSub("s21", "data-chunk", "data-doc"),
  mkSub("s22", "data-vdb", "data-storage"),
  mkSub("s23", "data-docstore", "data-storage"),

  // instanceOf
  mkInst("i01", "inst-gpt4o", "ai-llm"),
  mkInst("i02", "inst-claude", "ai-llm"),
  mkInst("i03", "inst-emb", "ai-emb"),
  mkInst("i04", "inst-mysql", "data-db"),
  mkInst("i05", "inst-s3", "data-file"),
  mkInst("i06", "inst-qdrant", "data-vdb"),
  mkInst("i07", "inst-es", "data-docstore"),

  // Object properties
  mkProp("p01", "data-source", "data-doc", "produces", "0..*"),
  mkProp("p02", "data-doc", "data-chunk", "hasChunk", "0..*"),
  mkProp(
    "p03",
    "data-chunk",
    "data-emb-cls",
    "hasEmbedding",
    "0..1",
  ),
  mkProp("p04", "data-emb-cls", "data-vdb", "storedIn", "1..1"),
  mkProp("p05", "ai-rag", "ai-llm", "usesModel", "1..1"),
  mkProp("p06", "ai-rag", "data-vdb", "retrievesFrom", "1..*"),
  mkProp("p07", "ai-ingest", "data-source", "readFrom", "1..*"),
  mkProp("p08", "ai-ingest", "data-vdb", "writesTo", "1..1"),
  mkProp("p09", "proc-ret", "data-vdb", "queriesStore", "1..*"),
  mkProp("p10", "proc-gen", "ai-llm", "useModel", "1..1"),
  mkProp("p11", "ai-emb", "data-chunk", "encodes", "0..*"),
  mkProp("p12", "proc-chunk", "data-chunk", "produces", "0..*"),
];

// Apply radial layout at module init (pure math — no DOM needed)
const { nodes: INITIAL_NODES, edges: INITIAL_EDGES_LAID } =
  computeRadialLayout(ONT_NODES, ONT_EDGES);

// ─────────────────────────────────────────────
// Detail Panel
// ─────────────────────────────────────────────
const Panel$ = styled.div`
  width: 280px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  pointer-events: all;
  max-height: 480px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 2px;
  }
`;

const PanelHead$ = styled.div<{ $color: string; $bg: string }>`
  background: ${(p) => p.$bg};
  border-bottom: 1px solid ${(p) => p.$color}30;
  padding: 11px 13px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  position: sticky;
  top: 0;

  .left {
    flex: 1;
  }

  .iri-tag {
    font-size: 9px;
    font-weight: 700;
    color: ${(p) => p.$color};
    letter-spacing: 0.5px;
    text-transform: uppercase;
    margin-bottom: 2px;
  }

  .title {
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
  }

  .kind-badge {
    display: inline-block;
    margin-top: 3px;
    font-size: 9px;
    padding: 1px 6px;
    border-radius: 20px;
    background: ${(p) => p.$color}18;
    color: ${(p) => p.$color};
    border: 1px solid ${(p) => p.$color}30;
    font-weight: 600;
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
    color: #94a3b8;
    padding: 2px;
    border-radius: 4px;
    flex-shrink: 0;
    margin-top: 2px;
    &:hover {
      background: #f1f5f9;
      color: #475569;
    }
  }
`;

const PanelBody$ = styled.div`
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PSection$ = styled.div`
  .sec-title {
    font-size: 9px;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 5px;
  }
  .sec-body {
    font-size: 12px;
    color: #334155;
    line-height: 1.5;
  }
`;

const PropRow$ = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 3px 0;
  border-bottom: 1px solid #f8fafc;

  .pname {
    font-size: 10px;
    font-weight: 700;
    color: #0369a1;
    flex-shrink: 0;
    font-family: monospace;
  }
  .prange {
    font-size: 10px;
    color: #64748b;
  }
  .pcard {
    font-size: 9px;
    color: #94a3b8;
    margin-left: auto;
    flex-shrink: 0;
  }
`;

const DataPropRow$ = styled.div`
  display: flex;
  gap: 6px;
  padding: 2px 0;
  .dpname {
    font-size: 9px;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    flex-shrink: 0;
  }
  .dpval {
    font-size: 11px;
    color: #334155;
    font-weight: 500;
  }
`;

const kindLabel: Record<OntKind, string> = {
  abstractClass: "Abstract Class",
  class: "Class",
  instance: "Individual",
};

function NodeDetail({
  node,
  onClose,
}: {
  node: Node<OntNodeData>;
  onClose: () => void;
}) {
  const ns = NS[node.data.ns];
  const d = node.data;

  return (
    <Panel$>
      <PanelHead$ $color={ns.color} $bg={ns.bg}>
        <div className="left">
          <div className="iri-tag">{d.iri}</div>
          <div className="title">{d.label}</div>
          <span className="kind-badge">
            {kindLabel[d.kind]}
          </span>
        </div>
        <button onClick={onClose}>
          <X size={13} />
        </button>
      </PanelHead$>
      <PanelBody$>
        <PSection$>
          <div className="sec-title">rdfs:comment</div>
          <div className="sec-body">{d.comment}</div>
        </PSection$>

        {d.objProps && d.objProps.length > 0 && (
          <PSection$>
            <div className="sec-title">Object Properties</div>
            {d.objProps.map((p, i) => (
              <PropRow$ key={i}>
                <span className="pname">{p.name}</span>
                <span className="prange">→ {p.range}</span>
                {p.cardinality && (
                  <span className="pcard">
                    [{p.cardinality}]
                  </span>
                )}
              </PropRow$>
            ))}
          </PSection$>
        )}

        {d.dataProps && d.dataProps.length > 0 && (
          <PSection$>
            <div className="sec-title">
              {d.kind === "instance"
                ? "Data Properties"
                : "Attributes"}
            </div>
            {d.dataProps.map((dp, i) => (
              <DataPropRow$ key={i}>
                <span className="dpname">{dp.name}</span>
                <span className="dpval">{dp.value}</span>
              </DataPropRow$>
            ))}
          </PSection$>
        )}

        {d.instances && d.instances.length > 0 && (
          <PSection$>
            <div className="sec-title">
              Individuals ({d.instances.length})
            </div>
            <div
              className="sec-body"
              style={{
                color: "#7c3aed",
                fontFamily: "monospace",
                fontSize: 11,
              }}
            >
              {d.instances.join(", ")}
            </div>
          </PSection$>
        )}

        {d.subClasses && d.subClasses.length > 0 && (
          <PSection$>
            <div className="sec-title">subClasses</div>
            <div
              className="sec-body"
              style={{
                fontFamily: "monospace",
                fontSize: 11,
                color: "#475569",
              }}
            >
              {d.subClasses.join(" · ")}
            </div>
          </PSection$>
        )}
      </PanelBody$>
    </Panel$>
  );
}

// ─────────────────────────────────────────────
// Legend
// ─────────────────────────────────────────────
const Legend$ = styled.div`
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 13px;
  pointer-events: all;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 200px;
`;

const LSection$ = styled.div`
  .ltitle {
    font-size: 9px;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 5px;
  }
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const LRow$ = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
  color: #475569;
  font-weight: 500;
`;

const LPill$ = styled.div<{
  $color: string;
  $bg: string;
  $dashed?: boolean;
}>`
  width: 48px;
  height: 18px;
  border-radius: 20px;
  background: ${(p) => p.$bg};
  border: ${(p) =>
    p.$dashed
      ? `1.5px dashed ${p.$color}`
      : `1.5px solid ${p.$color}`};
  flex-shrink: 0;
`;

const LRect$ = styled.div<{ $color: string }>`
  width: 36px;
  height: 18px;
  border-radius: 4px;
  background: white;
  border: 1.5px solid ${(p) => p.$color};
  flex-shrink: 0;
`;

const LLine$ = styled.div<{
  $color: string;
  $dashed?: boolean;
}>`
  width: 36px;
  height: 2px;
  background: ${(p) =>
    p.$dashed
      ? `repeating-linear-gradient(90deg, ${p.$color} 0, ${p.$color} 5px, transparent 5px, transparent 9px)`
      : p.$color};
  flex-shrink: 0;
`;

// ─────────────────────────────────────────────
// Search bar
// ─────────────────────────────────────────────
const SearchWrap$ = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 5px 10px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  pointer-events: all;
  min-width: 220px;

  input {
    border: none;
    outline: none;
    font-size: 12px;
    color: #334155;
    background: transparent;
    flex: 1;
    &::placeholder {
      color: #94a3b8;
    }
  }
  svg {
    color: #94a3b8;
    flex-shrink: 0;
  }
`;

// ─────────────────────────────────────────────
// Auto-layout button (lives inside ReactFlow for fitView access)
// ─────────────────────────────────────────────
const LayoutBtn = styled.button<{ $spinning: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  color: #475569;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.07);
  pointer-events: all;
  transition: all 0.15s;
  letter-spacing: 0.2px;

  svg {
    transition: transform 0.5s ease;
    transform: ${(p) =>
      p.$spinning ? "rotate(360deg)" : "rotate(0deg)"};
  }

  &:hover {
    background: #f5f3ff;
    border-color: #7c3aed;
    color: #7c3aed;
  }

  &:active {
    transform: scale(0.96);
  }
`;

function AutoLayoutPanel({
  nodes,
  edges,
  setNodes,
  setEdges,
}: {
  nodes: Node[];
  edges: Edge[];
  setNodes: (ns: Node[]) => void;
  setEdges: (es: Edge[]) => void;
}) {
  const { fitView } = useReactFlow();
  const [spinning, setSpinning] = useState(false);

  const handleLayout = useCallback(() => {
    setSpinning(true);
    const { nodes: laidNodes, edges: laidEdges } =
      computeRadialLayout(nodes, edges);
    setNodes(laidNodes);
    setEdges(laidEdges);
    requestAnimationFrame(() => {
      fitView({ padding: 0.15, maxZoom: 0.75, duration: 600 });
      setTimeout(() => setSpinning(false), 600);
    });
  }, [nodes, edges, setNodes, setEdges, fitView]);

  return (
    <LayoutBtn $spinning={spinning} onClick={handleLayout}>
      <RefreshCw size={12} />
      자동 정렬
    </LayoutBtn>
  );
}

// ─────────────────────────────────────────────
// GraphContent (fitView on mount)
// ─────────────────────────────────────────────
function GraphContent() {
  const { fitView } = useReactFlow();
  const initialized = useNodesInitialized();
  const done = useRef(false);

  useEffect(() => {
    if (done.current || !initialized) return;
    requestAnimationFrame(() =>
      fitView({ padding: 0.15, maxZoom: 0.75, duration: 500 }),
    );
    done.current = true;
  }, [initialized, fitView]);

  return (
    <>
      <Background gap={24} size={1} color="#e2e8f0" />
      <Controls showInteractive={false} />
      <MiniMap
        nodeColor={(n) =>
          NS[(n.data as OntNodeData)?.ns]?.color ?? "#94a3b8"
        }
        maskColor="rgba(0,0,0,0.04)"
        style={{ background: "white" }}
      />
    </>
  );
}

// ─────────────────────────────────────────────
// Main export
// ─────────────────────────────────────────────
export default function DataLineageGraph() {
  const [nodes, setNodes, onNodesChange] =
    useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    INITIAL_EDGES_LAID,
  );
  const [selectedNode, setSelectedNode] =
    useState<Node<OntNodeData> | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showLegend, setShowLegend] = useState(true);

  const handleNodeClick = useCallback((_: any, node: Node) => {
    setSelectedNode(
      (prev) => (prev?.id === node.id ? null : node) as any,
    );
  }, []);

  const handlePaneClick = useCallback(
    () => setSelectedNode(null),
    [],
  );

  // Highlight connected edges of selected node
  const styledEdges = useMemo(() => {
    if (!selectedNode) return edges;
    const id = selectedNode.id;
    return edges.map((e) => {
      const connected = e.source === id || e.target === id;
      return {
        ...e,
        style: {
          ...e.style,
          opacity: connected ? 1 : 0.15,
          strokeWidth: connected
            ? ((e.style?.strokeWidth as number) ?? 2) + 1
            : ((e.style?.strokeWidth as number) ?? 2),
        },
      };
    });
  }, [edges, selectedNode]);

  const styledNodes = useMemo(() => {
    const q = searchTerm.toLowerCase();
    if (!q && !selectedNode) return nodes;
    return nodes.map((n) => {
      const d = n.data as OntNodeData;
      const matchesSearch =
        !q ||
        d.label.toLowerCase().includes(q) ||
        d.iri.toLowerCase().includes(q);
      const isSelected = selectedNode?.id === n.id;
      const connectedToSelected = selectedNode
        ? edges.some(
            (e) =>
              (e.source === selectedNode.id &&
                e.target === n.id) ||
              (e.target === selectedNode.id &&
                e.source === n.id),
          )
        : true;

      return {
        ...n,
        style: {
          opacity:
            !matchesSearch ||
            (!connectedToSelected &&
              selectedNode &&
              !isSelected)
              ? 0.15
              : 1,
          transition: "opacity 0.2s",
        },
      };
    });
  }, [nodes, searchTerm, selectedNode, edges]);

  return (
    <Wrapper>
      <ReactFlowProvider>
        <ReactFlow
          nodes={styledNodes}
          edges={styledEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={handleNodeClick}
          onPaneClick={handlePaneClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.15, maxZoom: 0.75 }}
          nodesDraggable={true}
          nodesConnectable={false}
          elementsSelectable={true}
          minZoom={0.1}
          maxZoom={3}
          defaultEdgeOptions={{ animated: false }}
        >
          <GraphContent />

          {/* Bottom-left: auto layout button */}
          <Panel position="bottom-left">
            <AutoLayoutPanel
              nodes={nodes}
              edges={edges}
              setNodes={setNodes}
              setEdges={setEdges}
            />
          </Panel>

          {/* Top-left: search */}
          <Panel position="top-left">
            <SearchWrap$>
              <Search size={13} />
              <input
                placeholder="클래스 또는 IRI 검색…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    display: "flex",
                  }}
                >
                  <X size={12} style={{ color: "#94a3b8" }} />
                </button>
              )}
            </SearchWrap$>
          </Panel>

          {/* Top-right: legend toggle + detail */}
          <Panel position="top-right">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                alignItems: "flex-end",
              }}
            >
              <button
                onClick={() => setShowLegend((p) => !p)}
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: 6,
                  padding: "5px 10px",
                  fontSize: 11,
                  color: "#475569",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  pointerEvents: "all",
                }}
              >
                <BookOpen size={12} />
                {showLegend ? "Legend 숨기기" : "Legend 보기"}
              </button>

              {showLegend && (
                <Legend$>
                  <LSection$>
                    <div className="ltitle">Node Types</div>
                    <LRow$>
                      <LPill$
                        $color="#475569"
                        $bg="#f8fafc"
                        $dashed
                      />
                      <span>Abstract Class</span>
                    </LRow$>
                    <LRow$>
                      <LPill$ $color="#0369a1" $bg="#eff6ff" />
                      <span>Class</span>
                    </LRow$>
                    <LRow$>
                      <LRect$ $color="#7c3aed" />
                      <span>Individual (Instance)</span>
                    </LRow$>
                  </LSection$>
                  <LSection$>
                    <div className="ltitle">Edge Types</div>
                    <LRow$>
                      <LLine$ $color="#334155" />
                      <span>rdfs:subClassOf</span>
                    </LRow$>
                    <LRow$>
                      <LLine$ $color="#7c3aed" $dashed />
                      <span>rdf:type (instanceOf)</span>
                    </LRow$>
                    <LRow$>
                      <LLine$ $color="#0369a1" />
                      <span>owl:ObjectProperty</span>
                    </LRow$>
                  </LSection$>
                  <LSection$>
                    <div className="ltitle">Namespaces</div>
                    {(
                      Object.entries(NS) as [
                        OntNs,
                        (typeof NS)[OntNs],
                      ][]
                    ).map(([ns, m]) => (
                      <LRow$ key={ns}>
                        <div
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            background: m.color,
                            flexShrink: 0,
                          }}
                        />
                        <span>{m.label}</span>
                      </LRow$>
                    ))}
                  </LSection$>
                </Legend$>
              )}

              {selectedNode && (
                <NodeDetail
                  node={selectedNode}
                  onClose={() => setSelectedNode(null)}
                />
              )}
            </div>
          </Panel>
        </ReactFlow>
      </ReactFlowProvider>
    </Wrapper>
  );
}