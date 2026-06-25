import styled from "styled-components";
import ReactECharts from "echarts-for-react";
import { Maximize2, BarChart3, LineChart } from "lucide-react";
import { EChartsOption } from "echarts";
import {
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";

const ChartWrapper = styled.div`
  background-color: #fafbfc;
  border: 1px solid #e1e4e8;
  border-radius: 6px;
  padding: 10px;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.2s;

  &:hover {
    border-color: #d1d5db;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  }
`;

const ChartHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
  gap: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid #e5e7eb;
`;

const ChartTitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
`;

const ChartTitle = styled.h4`
  margin: 0;
  color: #24292e;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
`;

const ChartActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const IconButton = styled.button`
  background: none;
  border: 1px solid transparent;
  cursor: pointer;
  color: #6a737d;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3px;
  border-radius: 3px;
  transition: all 0.15s;

  &:hover {
    background-color: #f3f4f6;
    border-color: #d1d5db;
    color: #24292e;
  }

  &:active {
    background-color: #e5e7eb;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const ChartContent = styled.div`
  flex: 1;
  min-height: 0;
  position: relative;
`;

export interface MultiLineChartHandle {
  resize: () => void;
}

export interface MultiLineMonitoringChartProps {
  title: string;
  graphType: "line" | "bar";
  graphValue: {
    xData: string[];
    series: Array<{
      name: string;
      data: number[];
      color: string;
    }>;
  };
  onMaximize?: () => void;
  enableToggle?: boolean;
  onToggleType?: () => void;
}

// 노드별 색상 팔레트 (최대 10개 노드 지원)
export const nodeColors = [
  "#009178", // 초록 (기본)
  "#2563eb", // 파랑
  "#dc2626", // 빨강
  "#f59e0b", // 주황
  "#8b5cf6", // 보라
  "#10b981", // 민트
  "#f97316", // 오렌지
  "#06b6d4", // 청록
  "#ec4899", // 핑크
  "#84cc16", // 라임
];

// Hex to RGBA 변환 함수
const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const getMultiLineChartOption = (
  graphType: "line" | "bar",
  graphValue: {
    xData: string[];
    series: Array<{
      name: string;
      data: number[];
      color: string;
    }>;
  },
): EChartsOption => {
  const seriesConfig = graphValue.series.map((serie, index) => {
    const baseConfig = {
      name: serie.name,
      type: graphType,
      data: serie.data,
      smooth: graphType === "line",
      lineStyle:
        graphType === "line"
          ? {
              width: 2,
              color: serie.color,
            }
          : undefined,
      itemStyle: {
        color: serie.color,
      },
      areaStyle:
        graphType === "line"
          ? {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 0,
                    color: hexToRgba(serie.color, 0.15),
                  },
                  {
                    offset: 0.5,
                    color: hexToRgba(serie.color, 0.08),
                  },
                  {
                    offset: 1,
                    color: hexToRgba(serie.color, 0.02),
                  },
                ],
              },
            }
          : undefined,
      emphasis: {
        focus: "series",
        lineStyle:
          graphType === "line"
            ? {
                width: 3,
              }
            : undefined,
      },
    };

    return baseConfig;
  });

  return {
    animation: true,
    animationDuration: 300,
    grid: {
      left: "45",
      right: "20",
      top: "30",
      bottom: "30",
      containLabel: false,
    },
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderColor: "#e1e4e8",
      borderWidth: 1,
      textStyle: {
        color: "#24292e",
        fontSize: 11,
      },
      padding: [8, 12],
      axisPointer: {
        type: "line",
        lineStyle: {
          color: "#d1d5db",
          width: 1,
          type: "dashed",
        },
      },
    },
    legend: {
      show: true,
      top: 5,
      left: "center",
      itemWidth: 12,
      itemHeight: 12,
      textStyle: {
        fontSize: 10,
        color: "#6a737d",
      },
      icon: "circle",
    },
    xAxis: {
      type: "category",
      data: graphValue.xData,
      boundaryGap: graphType === "bar",
      axisLine: {
        lineStyle: {
          color: "#e1e4e8",
        },
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: "#6a737d",
        fontSize: 10,
        margin: 8,
      },
    },
    yAxis: {
      type: "value",
      splitLine: {
        lineStyle: {
          color: "#f3f4f6",
          type: "dashed",
        },
      },
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: "#6a737d",
        fontSize: 10,
        formatter: "{value}",
      },
    },
    series: seriesConfig,
  };
};

export default forwardRef(function MultiLineMonitoringChart(
  {
    title,
    graphType,
    graphValue,
    onMaximize,
    enableToggle = false,
    onToggleType,
  }: MultiLineMonitoringChartProps,
  ref,
) {
  const chartRef = useRef<ReactECharts>(null);

  useImperativeHandle(ref, () => ({
    resize: () => {
      if (chartRef.current) {
        const echartsInstance =
          chartRef.current.getEchartsInstance();
        if (echartsInstance) {
          echartsInstance.resize();
        }
      }
    },
  }));

  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        const echartsInstance =
          chartRef.current.getEchartsInstance();
        if (echartsInstance) {
          echartsInstance.resize();
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  const option = getMultiLineChartOption(graphType, graphValue);

  return (
    <ChartWrapper>
      <ChartHeader>
        <ChartTitleWrapper>
          <ChartTitle>{title}</ChartTitle>
        </ChartTitleWrapper>
        <ChartActions>
          {enableToggle && (
            <IconButton
              onClick={onToggleType}
              title="그래프 타입 변경"
            >
              {graphType === "line" ? (
                <BarChart3 />
              ) : (
                <LineChart />
              )}
            </IconButton>
          )}
          {onMaximize && (
            <IconButton onClick={onMaximize} title="확대">
              <Maximize2 />
            </IconButton>
          )}
        </ChartActions>
      </ChartHeader>
      <ChartContent>
        <ReactECharts
          ref={chartRef}
          option={option}
          style={{ height: "100%", width: "100%" }}
          opts={{ renderer: "canvas" }}
        />
      </ChartContent>
    </ChartWrapper>
  );
});