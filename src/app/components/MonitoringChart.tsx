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
import {
  getStatus,
  calculateAverage,
} from "@/app/utils/resourceUtils";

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

const AverageValue = styled.span<{
  $status: "safe" | "warning" | "danger";
}>`
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#10b981"; // 초록색
      case "warning":
        return "#f59e0b"; // 주황색
      case "danger":
        return "#ef4444"; // 빨간색
      default:
        return "#6a737d";
    }
  }};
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
    width: 14px;
    height: 14px;
  }
`;

const ChartContent = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
`;

export interface MonitoringChartProps {
  title: string;
  graphType: "line" | "bar";
  graphValue: {
    xData: string[];
    yData: number[];
  };
  onMaximize?: () => void;
  enableToggle?: boolean;
  onToggleType?: () => void;
  showAverage?: boolean; // 평균선 표시 여부 옵션
  colorTheme?: "basic" | "black" | "blue" | "red"; // 색상 테마 옵션 (red 추가)
}

// 색상 테마 정의
const colorThemes = {
  basic: {
    main: "#009178",
    mainLight: "#00b896",
    shadow: "rgba(0, 145, 120, 0.3)",
    area: [
      { offset: 0, color: "rgba(0, 145, 120, 0.15)" },
      { offset: 0.5, color: "rgba(0, 145, 120, 0.08)" },
      { offset: 1, color: "rgba(0, 145, 120, 0.02)" },
    ],
    tooltip: "rgba(0, 145, 120, 0.1)",
    pointer: "#009178",
  },
  black: {
    main: "#1f2937",
    mainLight: "#374151",
    shadow: "rgba(31, 41, 55, 0.3)",
    area: [
      { offset: 0, color: "rgba(31, 41, 55, 0.15)" },
      { offset: 0.5, color: "rgba(31, 41, 55, 0.08)" },
      { offset: 1, color: "rgba(31, 41, 55, 0.02)" },
    ],
    tooltip: "rgba(31, 41, 55, 0.1)",
    pointer: "#1f2937",
  },
  blue: {
    main: "#1e3a8a",
    mainLight: "#2563eb",
    shadow: "rgba(30, 58, 138, 0.3)",
    area: [
      { offset: 0, color: "rgba(30, 58, 138, 0.15)" },
      { offset: 0.5, color: "rgba(30, 58, 138, 0.08)" },
      { offset: 1, color: "rgba(30, 58, 138, 0.02)" },
    ],
    tooltip: "rgba(30, 58, 138, 0.1)",
    pointer: "#1e3a8a",
  },
  red: {
    main: "#dc2626",
    mainLight: "#ef4444",
    shadow: "rgba(220, 38, 38, 0.3)",
    area: [
      { offset: 0, color: "rgba(220, 38, 38, 0.15)" },
      { offset: 0.5, color: "rgba(220, 38, 38, 0.08)" },
      { offset: 1, color: "rgba(220, 38, 38, 0.02)" },
    ],
    tooltip: "rgba(220, 38, 38, 0.1)",
    pointer: "#dc2626",
  },
};

// 그래프 타입별 옵션 생성 함수
export const getChartOption = (
  type: "line" | "bar",
  data: { xData: string[]; yData: number[] },
  showAverage: boolean = true, // 평균선 표시 여부 옵션 추가
  colorTheme: "basic" | "black" | "blue" | "red" = "basic", // 색상 테마 옵션 추가
): EChartsOption => {
  const theme = colorThemes[colorTheme];

  const commonGrid = {
    left: "45",
    right: "20",
    top: "30",
    bottom: "30",
    containLabel: false,
  };

  // 평균값 계산
  const average =
    data.yData.length > 0
      ? data.yData.reduce((sum, val) => sum + val, 0) /
        data.yData.length
      : 0;

  if (type === "line") {
    return {
      grid: commonGrid,
      xAxis: {
        type: "category",
        data: data.xData,
        boundaryGap: false,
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
        splitLine: {
          show: false,
        },
      },
      yAxis: {
        type: "value",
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
        splitLine: {
          lineStyle: {
            color: "#f3f4f6",
            type: "dashed",
          },
        },
      },
      series: [
        {
          data: data.yData,
          type: "line",

          lineStyle: {
            color: theme.main,
            width: 2,
            shadowColor: theme.shadow,
            shadowBlur: 8,
            shadowOffsetY: 2,
          },
          itemStyle: {
            color: theme.main,
            borderWidth: 2,
            borderColor: "#ffffff",
          },
          showSymbol: false,
          symbolSize: 8,
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: theme.area,
            },
          },
          emphasis: {
            focus: "series",
            scale: true,
            itemStyle: {
              color: theme.mainLight,
              borderWidth: 4,
              borderColor: "#ffffff",
              shadowColor: theme.shadow,
              shadowBlur: 12,
            },
          },
          // 평균선 추가 (showAverage가 true일 때만)
          ...(showAverage && {
            markLine: {
              silent: true,
              symbol: "none",
              data: [
                {
                  yAxis: average,
                  lineStyle: {
                    color: "#94a3b8",
                    type: "dashed",
                    width: 1.5,
                  },
                  label: {
                    show: false, // 라벨 숨김
                  },
                },
              ],
            },
          }),
        },
      ],
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(17, 24, 39, 0.95)",
        borderWidth: 0,
        textStyle: {
          color: "#f9fafb",
          fontSize: 11,
          fontFamily: "monospace",
        },
        padding: [6, 10],
        axisPointer: {
          type: "line",
          lineStyle: {
            color: theme.pointer,
            width: 1,
            type: "dashed",
            opacity: 0.6,
          },
        },
        // 커스텀 formatter: 현재값 + 평균값 표시
        formatter: (params: any) => {
          const param = Array.isArray(params)
            ? params[0]
            : params;
          const value = param.value;
          const name = param.name;

          if (showAverage) {
            return `${name}<br/>Value: ${value.toFixed(3)}<br/>Avg: ${average.toFixed(3)}`;
          }
          return `${name}<br/>Value: ${value.toFixed(3)}`;
        },
      },
      animation: false,
    };
  }

  // bar type
  return {
    grid: commonGrid,
    xAxis: {
      type: "category",
      data: data.xData,
      boundaryGap: true,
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
        interval: "auto", // 자동으로 간격 조정
      },
      splitLine: {
        show: false,
      },
    },
    yAxis: {
      type: "value",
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
      splitLine: {
        lineStyle: {
          color: "#f3f4f6",
          type: "dashed",
        },
      },
    },
    series: [
      {
        data: data.yData,
        type: "bar",
        itemStyle: {
          color: theme.main,
          borderRadius: 0,
        },
        barWidth: "60%",
        emphasis: {
          itemStyle: {
            color: theme.mainLight,
          },
        },
        // bar 차트에도 평균선 추가 (showAverage가 true일 때만)
        ...(showAverage && {
          markLine: {
            silent: true,
            symbol: "none",
            data: [
              {
                yAxis: average,
                lineStyle: {
                  color: "#94a3b8",
                  type: "dashed",
                  width: 1.5,
                },
                label: {
                  show: false, // 라벨 숨김
                },
              },
            ],
          },
        }),
      },
    ],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(17, 24, 39, 0.95)",
      borderWidth: 0,
      textStyle: {
        color: "#f9fafb",
        fontSize: 11,
        fontFamily: "monospace",
      },
      padding: [6, 10],
      axisPointer: {
        type: "shadow",
        shadowStyle: {
          color: theme.tooltip,
        },
      },
      // 커스텀 formatter: 현재값 + 평균값 표시
      formatter: (params: any) => {
        const param = Array.isArray(params)
          ? params[0]
          : params;
        const value = param.value;
        const name = param.name;

        if (showAverage) {
          return `${name}<br/>Value: ${value.toFixed(3)}<br/>Avg: ${average.toFixed(3)}`;
        }
        return `${name}<br/>Value: ${value.toFixed(3)}`;
      },
    },
    animation: false,
  };
};

export default forwardRef(function MonitoringChart(
  {
    title,
    graphType,
    graphValue,
    onMaximize,
    enableToggle = false,
    onToggleType,
    showAverage = true, // 기본값 설정
    colorTheme = "basic", // 기본값 설정
  }: MonitoringChartProps,
  ref,
) {
  const chartOption = getChartOption(
    graphType,
    graphValue,
    showAverage,
    colorTheme,
  );
  const chartRef = useRef<any>(null);

  // 평균값 계산
  const average =
    graphValue.yData.length > 0
      ? graphValue.yData.reduce((sum, val) => sum + val, 0) /
        graphValue.yData.length
      : 0;

  const averageStatus = getStatus(average);

  // 차트 타입이나 데이터 변경 시 resize
  useEffect(() => {
    const timer = setTimeout(() => {
      if (chartRef.current) {
        try {
          const chartInstance =
            chartRef.current.getEchartsInstance();
          if (chartInstance) {
            chartInstance.resize();
          }
        } catch (error) {
          console.error("Error resizing chart:", error);
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [graphType, graphValue]);

  // 초기 마운트 시 resize (그리드 레이아웃 안정화 후)
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    // 여러 시점에 resize 시도
    [100, 300, 500].forEach((delay) => {
      timers.push(
        setTimeout(() => {
          if (chartRef.current) {
            try {
              const chartInstance =
                chartRef.current.getEchartsInstance();
              if (chartInstance) {
                chartInstance.resize();
              }
            } catch (error) {
              console.error("Error in initial resize:", error);
            }
          }
        }, delay),
      );
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      resize: () => {
        if (chartRef.current) {
          try {
            const chartInstance =
              chartRef.current.getEchartsInstance();
            if (chartInstance) {
              const beforeWidth = chartInstance.getWidth();
              const beforeHeight = chartInstance.getHeight();
              chartInstance.resize();
              const afterWidth = chartInstance.getWidth();
              const afterHeight = chartInstance.getHeight();
              console.log(
                `Chart resized: ${beforeWidth}x${beforeHeight} -> ${afterWidth}x${afterHeight}`,
              );
            }
          } catch (error) {
            console.error("Error in resize method:", error);
          }
        }
      },
      getChart: () => chartRef.current,
    }),
    [],
  );

  return (
    <ChartWrapper>
      <ChartHeader>
        <ChartTitleWrapper>
          <ChartTitle>{title}</ChartTitle>
          {showAverage && graphValue.yData.length > 0 && (
            <AverageValue $status={averageStatus}>
              AVG: {average.toFixed(3)}
            </AverageValue>
          )}
        </ChartTitleWrapper>
        <ChartActions>
          {enableToggle && onToggleType && (
            <IconButton
              onClick={onToggleType}
              title="Toggle chart type"
            >
              {graphType === "line" ? (
                <BarChart3 />
              ) : (
                <LineChart />
              )}
            </IconButton>
          )}
          <IconButton onClick={onMaximize} title="Maximize">
            <Maximize2 />
          </IconButton>
        </ChartActions>
      </ChartHeader>
      <ChartContent>
        <ReactECharts
          ref={chartRef}
          option={chartOption}
          style={{ width: "100%", height: "100%" }}
          notMerge={false}
          lazyUpdate={false}
          opts={{ renderer: "canvas" }}
        />
      </ChartContent>
    </ChartWrapper>
  );
});