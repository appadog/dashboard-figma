import { useRef, useEffect } from "react";
import styled from "styled-components";
import { TrendingUp } from "lucide-react";
import ReactEChartsCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { BarChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

echarts.use([
  BarChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  CanvasRenderer,
]);

const ChartContainer = styled.div`
  flex: 1;
  min-height: 200px;
  width: 100%;
`;

interface UsageTrendsProps {
  theme: DashboardStyleTokens;
}

export default function UsageTrends({ theme }: UsageTrendsProps) {
  const chartRef = useRef<ReactEChartsCore>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      chartRef.current?.getEchartsInstance()?.resize();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const days = ["월", "화", "수", "목", "금", "토", "일"];
  const cpuData = [65, 72, 68, 78, 82, 45, 38];
  const memoryData = [52, 58, 62, 68, 75, 40, 35];
  const gpuData = [45, 52, 48, 58, 65, 30, 25];

  const option = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      backgroundColor: theme.background.card,
      borderColor: theme.border.default,
      borderWidth: 1,
      textStyle: {
        color: theme.text.primary,
        fontSize: 12,
      },
    },
    legend: {
      data: ["CPU", "Memory", "GPU"],
      top: 0,
      right: 0,
      textStyle: {
        color: theme.text.secondary,
        fontSize: 11,
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "15%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: days,
      axisLine: { lineStyle: { color: theme.border.default } },
      axisTick: { show: false },
      axisLabel: {
        fontSize: 11,
        color: theme.text.secondary,
      },
    },
    yAxis: {
      type: "value",
      max: 100,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: theme.border.light } },
      axisLabel: {
        fontSize: 11,
        color: theme.text.secondary,
        formatter: "{value}%",
      },
    },
    series: [
      {
        name: "CPU",
        type: "bar",
        data: cpuData,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: theme.chart.gradient1[0] },
            { offset: 1, color: theme.chart.gradient1[1] },
          ]),
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: "25%",
      },
      {
        name: "Memory",
        type: "bar",
        data: memoryData,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: theme.chart.gradient2[0] },
            { offset: 1, color: theme.chart.gradient2[1] },
          ]),
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: "25%",
      },
      {
        name: "GPU",
        type: "bar",
        data: gpuData,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: theme.chart.gradient3[0] },
            { offset: 1, color: theme.chart.gradient3[1] },
          ]),
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: "25%",
      },
    ],
  };

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <TrendingUp size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>주간 사용량 트렌드</WidgetTitle>
      </WidgetHeader>
      <ChartContainer>
        <ReactEChartsCore
          ref={chartRef}
          echarts={echarts}
          option={option}
          style={{ height: "200px", width: "100%" }}
          opts={{ renderer: "canvas" }}
          notMerge={true}
          lazyUpdate={true}
          onChartReady={(instance) => {
            setTimeout(() => instance.resize(), 50);
          }}
        />
      </ChartContainer>
    </WidgetContainer>
  );
}
