import dagre from '@dagrejs/dagre';

//그래프 정렬
export const getLayoutDagre = (originNodes: any[], originEdges: any[]) => {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: 'LR',
    nodesep: 50,
    ranksep: 160,
    ranker: 'network-simplex',
    marginx: 20,
    marginy: 30,
  });

  // const nodes = structuredClone(originNodes);
  const nodes = JSON.parse(
    JSON.stringify(originNodes.filter((n: any) => n.type !== 'note'))
  );
  const notes = JSON.parse(
    JSON.stringify(originNodes.filter((n: any) => n.type === 'note'))
  );
  const edges = JSON.parse(JSON.stringify(originEdges));

  // 노드에 기본 width/height 설정 (measured가 없는 경우)
  nodes.forEach((n: any) => {
    // ReactFlow에서 measured된 크기가 있으면 사용, 없으면 기본값
    const width = n.measured?.width || n.width || 160;
    const height = n.measured?.height || n.height || 120;
    g.setNode(n.id, { width, height });
  });

  edges.forEach((e: any) => g.setEdge(e.source, e.target));
  dagre.layout(g);

  // 3) Dagre 좌표 적용 (좌상단 기준으로 변환)
  const placed = nodes.map((n: any) => {
    const gn = g.node(n.id);
    const w = gn.width ?? 180;
    const h = gn.height ?? 56;
    return {
      ...n,
      width: w,
      height: h,
      position: { x: gn.x - w / 2, y: gn.y - h / 2 },
    };
  });

  // 4) rank별 그룹화
  const ranks: Record<number, any[]> = {};
  g.nodes().forEach((id: string) => {
    const gn = g.node(id) as any; // gn.rank, gn.x, gn.y, width, height
    if (!ranks[gn.rank]) {
      ranks[gn.rank] = [];
    }
    ranks[gn.rank].push(gn);
  });

  // 5) 각 rank에서 겹침 방지 1D 컴팩션
  const minGap = 16; // 노드 사이 최소 여백(px)
  Object.values(ranks).forEach((group: any[]) => {
    // y 기준 정렬
    group.sort((a, b) => a.y - b.y);

    // 위->아래 스윕: 아래로 밀기
    for (let i = 1; i < group.length; i++) {
      const prev = group[i - 1];
      const cur = group[i];
      const needed = prev.y + prev.height / 2 + minGap + cur.height / 2;
      if (cur.y < needed) {
        cur.y = needed;
      }
    }
    // 아래->위 스윕: 위로 당기기 (기준선 근처로 회귀)
    for (let i = group.length - 2; i >= 0; i--) {
      const next = group[i + 1];
      const cur = group[i];
      const needed = next.y - next.height / 2 - minGap - cur.height / 2;
      if (cur.y > needed) {
        cur.y = needed;
      }
    }
  });

  // 6) lane 오프셋(선택): 동일 rank에서 너무 촘촘하면 x를 살짝씩 벌리기
  const laneDx = 24;
  Object.values(ranks).forEach((group: any[]) => {
    // 간단한 그리디: 위에서부터 내려오며 이전 노드와의 겹침 정도로 lane index 증가
    let lane = 0;
    for (let i = 0; i < group.length; i++) {
      group[i].x += lane * laneDx;
      lane = (lane + 1) % 3; // 0→1→2→0 순환 (필요하면 로직 개선)
    }
  });

  // 7) 보정된 gn.y, gn.x를 다시 반영
  const id2gn: Record<string, any> = {};
  g.nodes().forEach((id: string) => (id2gn[id] = g.node(id)));
  const finalNodes = placed.map((n: any) => {
    const gn = id2gn[n.id];
    return {
      ...n,
      position: { x: gn.x - n.width! / 2, y: gn.y - n.height! / 2 },
      // React Flow 쪽: 중앙 핸들 권장
      sourcePosition: 'right' as const,
      targetPosition: 'left' as const,
    };
  });

  return { nodes: [...finalNodes, ...notes], edges };
};
