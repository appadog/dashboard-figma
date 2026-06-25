import { memo } from 'react';
import type { EdgeProps } from 'reactflow';
import { Position, getBezierPath } from 'reactflow';
import styled from 'styled-components';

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

// ===== 스타일드 컴포넌트 =====
const HitPath = styled.path`
  fill: none;
  stroke: transparent;
  stroke-width: 12;
  cursor: pointer;
`;

const EdgePath = styled.path<{
  $color: string;
  $isActive?: boolean;
}>`
  fill: none;
  vector-effect: non-scaling-stroke;
  stroke: ${({ $color }) => $color};
  stroke-width: ${({ $isActive }) => ($isActive ? 3 : 2.5)};
  stroke-linecap: round;
  stroke-dasharray: 1 8;
  opacity: ${({ $isActive }) => ($isActive ? 0.8 : 0.6)};
  transition: all 0.2s ease;

  &:hover {
    opacity: 0.9;
    stroke-width: 3;
  }
`;

/**
 * ReferenceEdge
 * 
 * 방향성이 없는 참조 관계를 나타내는 엣지입니다.
 * - 화살표 없음
 * - 점선 스타일 (dashed)
 * - 회색 계열 색상
 * - 애니메이션 없음
 */
const ReferenceEdge = ({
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
    curvature: 0.2, // ReferenceEdge는 조금 더 부드럽게
  });

  // 참조 관계는 회색 계열로 표시
  const defaultColor = '#90A4AE';
  const strokeColor = data?.color ?? defaultColor;
  const isActive = data?.isActive ?? false;

  return (
    <>
      {/* 클릭용 히트박스 */}
      <HitPath d={edgePath} />

      {/* 점선 스타일의 참조 엣지 (화살표 없음) */}
      <EdgePath
        id={id}
        d={edgePath}
        $color={strokeColor}
        $isActive={isActive}
      />
    </>
  );
};

export default memo(ReferenceEdge);