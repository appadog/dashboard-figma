import styled from "styled-components";
import {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import GridLayout, { Layout } from "react-grid-layout";
import MonitoringChart, {
  getChartOption,
} from "./MonitoringChart";
import MultiLineMonitoringChart, {
  getMultiLineChartOption,
  nodeColors,
} from "./MultiLineMonitoringChart";
import ChartModal from "./ChartModal";
import ReactECharts from "echarts-for-react";
import {
  Eye,
  EyeOff,
  Settings,
  RotateCcw,
  Maximize,
  AlignVerticalJustifyStart,
} from "lucide-react";
import "@/styles/grid-layout.css";

const MonitoringContainer = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
`;

const DisabledOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  border-radius: 8px;
`;

const DisabledMessage = styled.div`
  background-color: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 32px 48px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  .icon {
    width: 64px;
    height: 64px;
    margin: 0 auto 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f3f4f6;
    border-radius: 50%;
    color: #9ca3af;

    svg {
      width: 32px;
      height: 32px;
    }
  }

  .title {
    font-size: 18px;
    font-weight: 600;
    color: #374151;
    margin-bottom: 8px;
  }

  .description {
    font-size: 14px;
    color: #6b7280;
  }
`;

export const ControlsWrapper = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
  position: relative;
`;

export const IconButton = styled.button`
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid #d1d5db;
  background-color: #ffffff;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  &:hover {
    border-color: #009178;
    background-color: #f0fdf4;
    color: #009178;
    box-shadow: 0 2px 4px rgba(0, 145, 120, 0.15);
  }

  svg {
    width: 15px;
    height: 15px;
  }
`;

export const ChartControlsPanel = styled.div<{
  $isOpen: boolean;
}>`
  position: absolute;
  top: 32px;
  right: 0;
  width: 200px;
  max-height: 280px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 8px;
  display: ${(props) => (props.$isOpen ? "flex" : "none")};
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  z-index: 20;

  /* 스크롤바 스타일링 */
  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #f3f4f6;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 2px;

    &:hover {
      background: #9ca3af;
    }
  }
`;

export const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 6px;
  margin-bottom: 6px;
  border-bottom: 1px solid #e5e7eb;

  h4 {
    margin: 0;
    font-size: 12px;
    font-weight: 600;
    color: #111827;
  }
`;

export const ChartToggleButton = styled.button<{
  $active: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  font-size: 11px;
  font-weight: 500;
  border-radius: 6px;
  border: 1px solid
    ${(props) => (props.$active ? "#009178" : "#e5e7eb")};
  background-color: ${(props) =>
    props.$active ? "#d1fae5" : "#ffffff"};
  color: ${(props) => (props.$active ? "#065f46" : "#6b7280")};
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;

  &:hover {
    border-color: ${(props) =>
      props.$active ? "#009178" : "#9ca3af"};
    background-color: ${(props) =>
      props.$active ? "#d1fae5" : "#f9fafb"};
  }

  svg {
    width: 13px;
    height: 13px;
    flex-shrink: 0;
  }

  span {
    flex: 1;
  }
`;

const GridLayoutWrapper = styled.div`
  .react-grid-layout {
    position: relative;
    transition: height 0.2s;
  }

  .react-grid-item {
    transition: all 0.2s;
    overflow: hidden;
  }

  .react-grid-item.react-grid-placeholder {
    background: #009178;
    opacity: 0.2;
    transition-duration: 100ms;
    z-index: 2;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -o-user-select: none;
    user-select: none;
    border-radius: 12px;
  }

  .react-grid-item.resizing {
    transition: none;
    z-index: 100;
    will-change: width, height;
  }

  .react-grid-item.react-draggable-dragging {
    transition: none;
    z-index: 100;
    will-change: transform;
    box-shadow:
      0 10px 15px -3px rgba(0, 0, 0, 0.1),
      0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }

  .react-grid-item.dropping {
    visibility: hidden;
  }

  .react-grid-item.react-grid-placeholder {
    background: #009178;
    opacity: 0.2;
    transition-duration: 100ms;
    z-index: 2;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -o-user-select: none;
    user-select: none;
    border-radius: 12px;
  }
`;

interface ChartConfig {
  id: string;
  title: string;
  graphType: "line" | "bar";
  graphValue: {
    xData: string[];
    yData?: number[];
    series?: Array<{
      name: string;
      data: number[];
      color: string;
    }>;
  };
  enabled: boolean;
  enableToggle: boolean;
  showAverage?: boolean;
  colorTheme?: "basic" | "black" | "blue" | "red";
  isMultiLine?: boolean;
}

interface MonitoringGridProps {
  chartsData: ChartConfig[];
  onChartsChange?: (charts: ChartConfig[]) => void;
  disabled?: boolean; // 비활성화 상태 추가
  disabledMessage?: string; // 비활성화 메시지
}

const initialLayout: Layout[] = [
  { i: "cpu", x: 0, y: 0, w: 6, h: 2, minW: 4, minH: 2 },
  { i: "nodes-cpu", x: 6, y: 0, w: 6, h: 2, minW: 4, minH: 2 },
  { i: "memory", x: 0, y: 2, w: 6, h: 2, minW: 4, minH: 2 },
  { i: "nodes-memory", x: 6, y: 2, w: 6, h: 2, minW: 4, minH: 2 },
  { i: "pods", x: 0, y: 4, w: 12, h: 2, minW: 4, minH: 2 },
];

export interface MonitoringGridHandle {
  resizeAllCharts: () => void;
  resetLayout: () => void;
  compactLayout: () => void;
  charts: ChartConfig[];
  toggleChart: (id: string) => void;
}

const MonitoringGrid = forwardRef<
  MonitoringGridHandle,
  MonitoringGridProps
>(({ chartsData, onChartsChange, disabled = false, disabledMessage = "Monitoring is currently disabled" }, ref) => {
  const [charts, setCharts] =
    useState<ChartConfig[]>(chartsData);
  const [layout, setLayout] = useState<Layout[]>(initialLayout);
  const [modalChart, setModalChart] =
    useState<ChartConfig | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [refreshKey, setRefreshKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRefs = useRef<{ [key: string]: any }>({});

  // chartsData prop이 변경될 때 업데이트 (graphValue만 업데이트하고 사용자 설정은 유지)
  useEffect(() => {
    setCharts((prevCharts) => {
      return chartsData.map((newChart) => {
        const existingChart = prevCharts.find(
          (c) => c.id === newChart.id,
        );

        // 기존 차트가 있으면 graphValue만 업데이트하고 graphType과 enabled는 유지
        if (existingChart) {
          return {
            ...existingChart,
            graphValue: newChart.graphValue, // 데이터만 업데이트
            title: newChart.title, // 제목은 업데이트 (변경될 수 있으므로)
          };
        }

        // 새로운 차트면 그대로 추가
        return newChart;
      });
    });

    // 팝업이 열려있는 경우, modalChart도 함께 업데이트
    setModalChart((prevModalChart) => {
      if (!prevModalChart) return null;
      
      const updatedChart = chartsData.find(
        (chart) => chart.id === prevModalChart.id,
      );
      
      if (updatedChart) {
        return {
          ...prevModalChart,
          graphValue: updatedChart.graphValue,
          title: updatedChart.title,
        };
      }
      
      return prevModalChart;
    });
  }, [chartsData]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();

    // ResizeObserver로 컨테이너 크기 변화 감지
    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
      resizeObserver.disconnect();
    };
  }, []);

  // 초기 마운트 및 레이아웃 변경 시 모든 차트 resize
  useEffect(() => {
    const resizeAllCharts = () => {
      Object.values(chartRefs.current).forEach((ref) => {
        if (ref?.resize) {
          ref.resize();
        }
      });
    };

    // 여러 시점에 resize 시도
    const timers = [
      setTimeout(resizeAllCharts, 100),
      setTimeout(resizeAllCharts, 300),
      setTimeout(resizeAllCharts, 500),
    ];

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [layout, charts, containerWidth]);

  // GridLayout의 onResizeStop 핸들러 추가
  const handleResizeStop = () => {
    setTimeout(() => {
      Object.values(chartRefs.current).forEach((ref) => {
        if (ref?.resize) {
          ref.resize();
        }
      });
    }, 50);
  };

  // GridLayout의 onDragStop 핸들러 추가
  const handleDragStop = () => {
    setTimeout(() => {
      Object.values(chartRefs.current).forEach((ref) => {
        if (ref?.resize) {
          ref.resize();
        }
      });
    }, 50);
  };

  // 모든 차트를 resize하는 함수
  const resizeAllCharts = () => {
    console.log("resizeAllCharts called");

    // 강제 리렌더링으로 차트를 완전히 새로 그리기
    setRefreshKey((prev) => prev + 1);

    setTimeout(() => {
      const chartKeys = Object.keys(chartRefs.current);
      console.log(
        `Resizing ${chartKeys.length} charts:`,
        chartKeys.join(", "),
      );

      Object.entries(chartRefs.current).forEach(
        ([key, ref]) => {
          if (ref?.resize) {
            ref.resize();
            console.log(`${key} resized successfully`);
          } else {
            console.log(`${key} has no resize method`);
          }
        },
      );

      // 강제로 window resize 이벤트 발생
      window.dispatchEvent(new Event("resize"));
    }, 100);
  };

  const toggleChart = (id: string) => {
    setCharts((prev) => {
      const newCharts = prev.map((chart) =>
        chart.id === id
          ? { ...chart, enabled: !chart.enabled }
          : chart,
      );

      // 차트가 다시 켜질 때 초기 레이아웃으로 복구
      const updatedChart = newCharts.find((c) => c.id === id);
      if (updatedChart?.enabled) {
        const initialLayoutItem = initialLayout.find(
          (item) => item.i === id,
        );
        if (initialLayoutItem) {
          setLayout((prevLayout) => {
            const layoutWithoutItem = prevLayout.filter(
              (item) => item.i !== id,
            );
            return [
              ...layoutWithoutItem,
              { ...initialLayoutItem },
            ];
          });
        }
      } else {
        // 차트가 꺼질 때는 레이아웃에서 제거
        setLayout((prevLayout) =>
          prevLayout.filter((item) => item.i !== id),
        );
      }

      // 부모에게 알림 (setTimeout으로 다음 렌더링 사이클에서 실행)
      setTimeout(() => {
        onChartsChange?.(newCharts);
      }, 0);

      return newCharts;
    });
  };

  const toggleChartType = (id: string) => {
    setCharts((prev) =>
      prev.map((chart) =>
        chart.id === id
          ? {
              ...chart,
              graphType:
                chart.graphType === "line" ? "bar" : "line",
            }
          : chart,
      ),
    );
  };

  const handleLayoutChange = (newLayout: Layout[]) => {
    setLayout(newLayout);
  };

  const handleMaximize = (chart: ChartConfig) => {
    setModalChart(chart);
  };

  const handleModalToggleType = () => {
    if (!modalChart) return;
    
    const newType = modalChart.graphType === "line" ? "bar" : "line";
    
    // modalChart 업데이트
    setModalChart({
      ...modalChart,
      graphType: newType,
    });
    
    // charts state도 함께 업데이트
    setCharts((prev) =>
      prev.map((chart) =>
        chart.id === modalChart.id
          ? { ...chart, graphType: newType }
          : chart,
      ),
    );
  };

  const handleResetLayout = () => {
    setLayout(initialLayout);
  };

  // 레이아웃을 정렬하는 함수 (크기는 유지하고 빈 공간 제거)
  const handleCompactLayout = () => {
    setLayout((currentLayout) => {
      const cols = 12;

      // 현재 레이아웃을 y, x 순으로 정렬
      const sortedLayout = [...currentLayout].sort((a, b) => {
        if (a.y === b.y) return a.x - b.x;
        return a.y - b.y;
      });

      const compacted: Layout[] = [];

      sortedLayout.forEach((item) => {
        // 가능한 가장 위쪽 위치 찾기
        let bestY = 0;
        let bestX = 0; // 왼쪽부터 시작

        while (true) {
          // 현재 위치에서 배치 가능한지 확인
          let canPlace = true;

          for (const existing of compacted) {
            if (
              bestX < existing.x + existing.w &&
              bestX + item.w > existing.x &&
              bestY < existing.y + existing.h &&
              bestY + item.h > existing.y
            ) {
              canPlace = false;
              break;
            }
          }

          if (canPlace && bestX + item.w <= cols) {
            // 배치 가능하면 추가 (크기는 그대로 유지)
            compacted.push({
              ...item,
              x: bestX,
              y: bestY,
            });
            break;
          }

          // 현재 위치에 배치 불가능하면 다음 위치 시도
          bestX++;
          if (bestX + item.w > cols) {
            // 행을 벗어나면 다음 행으로
            bestX = 0;
            bestY++;
          }

          // 무한 루프 방지
          if (bestY > 100) {
            compacted.push({ ...item, x: 0, y: bestY });
            break;
          }
        }
      });

      return compacted;
    });

    // 정렬 후 차트 resize
    setTimeout(() => {
      Object.values(chartRefs.current).forEach((ref) => {
        if (ref?.resize) {
          ref.resize();
        }
      });
    }, 100);
  };

  const enabledCharts = charts.filter((chart) => chart.enabled);
  const filteredLayout = layout.filter((item) =>
    enabledCharts.some((chart) => chart.id === item.i),
  );

  useImperativeHandle(
    ref,
    () => ({
      resizeAllCharts,
      resetLayout: handleResetLayout,
      compactLayout: handleCompactLayout,
      charts,
      toggleChart,
    }),
    [charts],
  );

  return (
    <>
      <GridLayoutWrapper ref={containerRef}>
        <MonitoringContainer>
          {disabled && (
            <DisabledOverlay>
              <DisabledMessage>
                <div className="icon">
                  <EyeOff />
                </div>
                <div className="title">Monitoring Disabled</div>
                <div className="description">{disabledMessage}</div>
              </DisabledMessage>
            </DisabledOverlay>
          )}
          <GridLayout
            className="layout"
            layout={filteredLayout}
            cols={12}
            rowHeight={60}
            width={containerWidth}
            onLayoutChange={handleLayoutChange}
            compactType={null}
            preventCollision={true}
            allowOverlap={false}
            onResizeStop={handleResizeStop}
            onDragStop={handleDragStop}
          >
            {enabledCharts.map((chart) => (
              <div key={chart.id}>
                {chart.isMultiLine ? (
                  <MultiLineMonitoringChart
                    key={`${chart.id}-${refreshKey}`}
                    title={chart.title}
                    graphType={chart.graphType}
                    graphValue={chart.graphValue as { xData: string[]; series: Array<{ name: string; data: number[]; color: string }> }}
                    onMaximize={() => handleMaximize(chart)}
                    enableToggle={chart.enableToggle}
                    onToggleType={() => toggleChartType(chart.id)}
                    ref={(ref) =>
                      (chartRefs.current[chart.id] = ref)
                    }
                  />
                ) : (
                  <MonitoringChart
                    key={`${chart.id}-${refreshKey}`}
                    title={chart.title}
                    graphType={chart.graphType}
                    graphValue={chart.graphValue as { xData: string[]; yData: number[] }}
                    onMaximize={() => handleMaximize(chart)}
                    enableToggle={chart.enableToggle}
                    onToggleType={() => toggleChartType(chart.id)}
                    showAverage={chart.showAverage ?? true} // showAverage 전달
                    colorTheme={chart.colorTheme ?? "basic"} // colorTheme 전달
                    ref={(ref) =>
                      (chartRefs.current[chart.id] = ref)
                    }
                  />
                )}
              </div>
            ))}
          </GridLayout>
        </MonitoringContainer>
      </GridLayoutWrapper>

      {modalChart && (
        <ChartModal
          isOpen={true}
          onClose={() => setModalChart(null)}
          title={modalChart.title}
          average={
            modalChart.graphValue.yData?.length > 0
              ? modalChart.graphValue.yData.reduce((sum, val) => sum + val, 0) /
                modalChart.graphValue.yData.length
              : undefined
          }
          showAverage={modalChart.isMultiLine ? false : (modalChart.showAverage ?? true)}
          graphType={modalChart.graphType}
          enableToggle={modalChart.enableToggle}
          onToggleType={handleModalToggleType}
        >
          <div style={{ width: "100%", height: "100%" }}>
            <ReactECharts
              option={
                modalChart.isMultiLine
                  ? getMultiLineChartOption(
                      modalChart.graphType,
                      modalChart.graphValue as { xData: string[]; series: Array<{ name: string; data: number[]; color: string }> },
                    )
                  : getChartOption(
                      modalChart.graphType,
                      modalChart.graphValue as { xData: string[]; yData: number[] },
                      modalChart.showAverage ?? true,
                      modalChart.colorTheme ?? "basic",
                    )
              }
              style={{ width: "100%", height: "100%" }}
              notMerge={false}
              lazyUpdate={false}
            />
          </div>
        </ChartModal>
      )}
    </>
  );
});

MonitoringGrid.displayName = "MonitoringGrid";

export default MonitoringGrid;