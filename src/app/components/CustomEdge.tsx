import { memo } from 'react';
import type { EdgeProps } from 'reactflow';
import { Position, getBezierPath } from 'reactflow';
import styled, { keyframes, css } from 'styled-components';

const OFFSET = 0;

// ===== 방향/오프셋 유틸 =====
const getDirection = (
  srcX: number,
  srcY: number,
  tgtX: number,
  tgtY: number
) => {
  const dx = tgtX - srcX;
  const dy = tgtY - srcY;
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? Position.Right : Position.Left;
  }
  return dy > 0 ? Position.Bottom : Position.Top;
};
const offsetX = (pos: Position) =>
  pos === Position.Right ? OFFSET : pos === Position.Left ? -OFFSET : 0;
const offsetY = (pos: Position) =>
  pos === Position.Bottom ? OFFSET : pos === Position.Top ? -OFFSET : 0;

// ===== 팔레트(카드와 통일) =====
const C = {
  blue: { hex: '#2196F3' },
  teal: { hex: '#2ECC6B8' },
  indigo: { hex: '#5C6BC0' },
  green: { hex: '#2ECC71' },
  red: { hex: '#E53935' },
  amber: { hex: '#FFC107' },
  gray: { hex: '#90A4AE' },
  slate: { hex: '#78909C' },
  orange: { hex: '#FB8C00' },
};

// ===== 애니메이션 키프레임 =====
// 흐르는 대시(→) : stroke-dashoffset 감소
const flow = keyframes`
  to { stroke-dashoffset: -24; }
`;
// 흐르는 대시(←) : stroke-dashoffset 증가
const flowReverse = keyframes`
  to { stroke-dashoffset: 24; }
`;
// 깜빡임(에러)
const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

// ===== 상태 정규화 =====
const norm = (s?: string) =>
  (s ?? '')
    .toUpperCase()
    .replace(/\s+/g, '')
    .replace('SCEDULED', 'SCHEDULED')
    .replace('STOPED', 'STOPPED');

// ===== 상태별 스타일 프리셋 =====
type Variant = {
  color: string;
  width?: number;
  dash?: string; // '6 8' 같은 값
  flow?: 'forward' | 'reverse' | false;
  duration?: number; // ms
};

const byStatus: Record<string, Variant> = {
  // 대기열 계열: 은은한 대시 흐름
  PENDING: {
    color: C.indigo.hex,
    dash: '6 8',
    flow: 'forward',
    duration: 1400,
  },
  SCHEDULED: {
    color: C.teal.hex,
    dash: '6 8',
    flow: 'forward',
    duration: 1500,
  },
  QUEUED: { color: C.slate.hex, dash: '6 8', flow: 'forward', duration: 1600 },

  // 실행/완료
  RUNNING: {
    color: C.blue.hex,
    dash: '10 10',
    flow: 'forward',
    duration: 700,
    width: 2.8,
  },
  COMPLETED: { color: C.green.hex, dash: undefined, flow: false, width: 2.5 },

  // 중단/정지/스킵
  PAUSED: { color: C.amber.hex, dash: '2 10', flow: false },
  STOPPED: { color: C.gray.hex, dash: undefined, flow: false, width: 2.2 },
  SKIPPED: { color: C.slate.hex, dash: '4 10', flow: false },

  // 차단/경고: 살짝 역방향 흐름 느낌을 줘 대비
  BLOCKED: {
    color: C.orange.hex,
    dash: '8 8',
    flow: 'reverse',
    duration: 900,
    width: 2.6,
  },

  // 실패
  FAILED: {
    color: C.red.hex,
    dash: '2 6',
    flow: 'reverse',
    duration: 900,
    width: 2.6,
  },
};

// ===== 스타일드 Path =====
const HitPath = styled.path`
  fill: none;
  stroke: transparent;
  stroke-width: 12;
  cursor: pointer;
`;

const EdgePath = styled.path<{
  $color: string;
  $dash?: string;
  $flow?: 'forward' | 'reverse' | false;
  $duration?: number;
  $failed?: boolean;
  $width?: number;
}>`
  fill: none;
  vector-effect: non-scaling-stroke;
  stroke: ${({ $color }) => $color};
  stroke-width: ${({ $width }) => $width ?? 4};
  stroke-linecap: round;

  ${({ $dash }) =>
    $dash
      ? css`
          stroke-dasharray: ${$dash};
        `
      : ''}

  ${({ $flow, $duration }) =>
    $flow &&
    css`
      animation: ${$flow === 'forward' ? flow : flowReverse}
        ${$duration ?? 1200}ms linear infinite;
    `}

  ${({ $failed }) =>
    $failed &&
    css`
      animation: ${blink} 900ms ease-in-out infinite;
    `}
`;

const CustomEdge = ({
  id,
  data,
  source,
  target,
  sourceX,
  sourceY,
  targetX,
  targetY,
}: EdgeProps) => {
  const sourcePos = getDirection(sourceX, sourceY, targetX, targetY);
  const targetPos = getDirection(targetX, targetY, sourceX, sourceY);

  const [edgePath] = getBezierPath({
    sourceX: sourceX + offsetX(sourcePos),
    sourceY: sourceY + offsetY(sourcePos),
    sourcePosition: sourcePos,
    targetX: targetX + offsetX(targetPos),
    targetY: targetY + offsetY(targetPos),
    targetPosition: targetPos,
    curvature: 0.25,
  });

  // ---- 상태 판정: target 노드 상태를 우선으로 (간선 "흐름의 목적지" 기준)
  const rawStatus: string | undefined = data?.status;
  const status = norm(rawStatus);

  // 상태가 없을 때 fallback 처리
  const preset = status ? (byStatus[status] ?? byStatus.PENDING) : null;

  // ---- hover/선택/에러 오버라이드
  const isActive = data?.isActive || false;
  const strokeColor = isActive
    ? '#009178'
    : data?.error
      ? C.red.hex
      : (preset?.color ?? '#c8cdd3'); // ← 상태 없을 때 기본 연회색

  // 마커 id는 엣지 id마다 고유
  const markerId = `arrow-${id}`;

  return (
    <>
      <defs>
        <marker
          id={markerId}
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path
            d="M0,0 L8,4 L0,8 Z"
            fill={strokeColor}
            stroke={strokeColor}
            strokeWidth="1.5"
          />
        </marker>
      </defs>

      {/* 클릭용 히트박스 */}
      <HitPath d={edgePath} />

      {/* 보이는 선: 상태 기반 스타일 */}
      <EdgePath
        id={id}
        d={edgePath}
        $color={strokeColor}
        $dash={preset?.dash}
        $flow={preset?.flow}
        $duration={preset?.duration}
        $failed={status === 'FAILED'}
        $width={preset?.width}
        markerEnd={`url(#${markerId})`}
      />
    </>
  );
};

export default memo(CustomEdge);
