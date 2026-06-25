import styled from "styled-components";
import { Activity } from "lucide-react";
import ReactEChartsCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { LineChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

echarts.use([
  LineChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  CanvasRenderer,
]);

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
`;

const StatCard = styled.div<{ $theme: DashboardStyleTokens; $value?: number }>`
  padding: 14px;
  background: linear-gradient(135deg, ${(props) => props.$theme.background.hover}, ${(props) => props.$theme.background.secondary});
  border-radius: 10px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid ${(props) => {
    if (props.$value === undefined) return props.$theme.border.light;
    if (props.$value >= 80) return `${props.$theme.status.error}40`;
    if (props.$value >= 60) return `${props.$theme.status.warning}40`;
    return `${props.$theme.status.success}40`;
  }};
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: ${(props) => {
      if (props.$value === undefined) return props.$theme.accent;
      if (props.$value >= 80) return props.$theme.status.error;
      if (props.$value >= 60) return props.$theme.status.warning;
      return props.$theme.status.success;
    }};
    border-radius: 10px 0 0 10px;
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 60px;
    height: 60px;
    background: ${(props) => {
      if (props.$value === undefined) return `radial-gradient(circle, ${props.$theme.accent}15, transparent)`;
      if (props.$value >= 80) return `radial-gradient(circle, ${props.$theme.status.error}20, transparent)`;
      if (props.$value >= 60) return `radial-gradient(circle, ${props.$theme.status.warning}20, transparent)`;
      return `radial-gradient(circle, ${props.$theme.status.success}20, transparent)`;
    }};
    border-radius: 50%;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(props) => {
      if (props.$value === undefined) return `0 4px 12px ${props.$theme.accent}15`;
      if (props.$value >= 80) return `0 4px 12px ${props.$theme.status.error}20`;
      if (props.$value >= 60) return `0 4px 12px ${props.$theme.status.warning}20`;
      return `0 4px 12px ${props.$theme.status.success}20`;
    }};
  }
`;

const StatLabel = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 11px;
  color: ${(props) => props.$theme.text.secondary};
  margin-bottom: 4px;
  transition: color 0.3s ease;
`;

const StatValue = styled.div<{ $theme: DashboardStyleTokens; $value?: number }>`
  font-size: 20px;
  font-weight: 700;
  color: ${(props) => {
    if (props.$value === undefined) return props.$theme.text.primary;
    if (props.$value >= 80) return props.$theme.status.error;
    if (props.$value >= 60) return props.$theme.status.warning;
    return props.$theme.status.success;
  }};
  transition: color 0.3s ease;
  text-shadow: ${(props) => {
    if (props.$value === undefined) return "none";
    if (props.$value >= 80) return `0 0 10px ${props.$theme.status.error}30`;
    if (props.$value >= 60) return `0 0 10px ${props.$theme.status.warning}30`;
    return `0 0 10px ${props.$theme.status.success}30`;
  }};
`;

const ChartContainer = styled.div`
  flex: 1;
  min-height: 150px;
  width: 100%;
`;

interface ResourceMonitorProps {
  theme: DashboardStyleTokens;
}

export default function ResourceMonitor({ theme }: ResourceMonitorProps) {
  const cpuData = Array.from({ length: 20 }, (_, i) =>
    Math.floor(Math.random() * 40 + 30)
  );
  const memoryData = Array.from({ length: 20 }, (_, i) =>
    Math.floor(Math.random() * 30 + 50)
  );
  const gpuData = Array.from({ length: 20 }, (_, i) =>
    Math.floor(Math.random() * 50 + 20)
  );

  const option = {
    tooltip: {
      trigger: "axis",
      backgroundColor: theme.background.card,
      borderColor: theme.border.default,
      borderWidth: 1,
      textStyle: {
        color: theme.text.primary,
        fontSize: 12,
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "10%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: Array.from({ length: 20 }, (_, i) => ""),
      axisLine: { lineStyle: { color: theme.border.default } },
      axisTick: { show: false },
      axisLabel: { show: false },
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
        type: "line",
        smooth: true,
        data: cpuData,
        lineStyle: { color: theme.chart.primary, width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: theme.chart.gradient1[0] },
            { offset: 1, color: theme.chart.gradient1[1] },
          ]),
        },
        showSymbol: false,
      },
      {
        name: "Memory",
        type: "line",
        smooth: true,
        data: memoryData,
        lineStyle: { color: theme.chart.secondary, width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: theme.chart.gradient2[0] },
            { offset: 1, color: theme.chart.gradient2[1] },
          ]),
        },
        showSymbol: false,
      },
      {
        name: "GPU",
        type: "line",
        smooth: true,
        data: gpuData,
        lineStyle: { color: theme.chart.tertiary, width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: theme.chart.gradient3[0] },
            { offset: 1, color: theme.chart.gradient3[1] },
          ]),
        },
        showSymbol: false,
      },
    ],
  };

  const currentCpu = cpuData[cpuData.length - 1];
  const currentMemory = memoryData[memoryData.length - 1];
  const currentGpu = gpuData[gpuData.length - 1];

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <Activity size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>리소스 모니터링</WidgetTitle>
      </WidgetHeader>
      <StatsGrid>
        <StatCard $theme={theme} $value={currentCpu}>
          <StatLabel $theme={theme}>CPU</StatLabel>
          <StatValue $theme={theme} $value={currentCpu}>{currentCpu}%</StatValue>
        </StatCard>
        <StatCard $theme={theme} $value={currentMemory}>
          <StatLabel $theme={theme}>Memory</StatLabel>
          <StatValue $theme={theme} $value={currentMemory}>{currentMemory}%</StatValue>
        </StatCard>
        <StatCard $theme={theme} $value={currentGpu}>
          <StatLabel $theme={theme}>GPU</StatLabel>
          <StatValue $theme={theme} $value={currentGpu}>{currentGpu}%</StatValue>
        </StatCard>
        <StatCard $theme={theme}>
          <StatLabel $theme={theme}>Disk I/O</StatLabel>
          <StatValue $theme={theme}>42 MB/s</StatValue>
        </StatCard>
      </StatsGrid>
      <ChartContainer>
        <ReactEChartsCore
          echarts={echarts}
          option={option}
          style={{ height: "150px", width: "100%" }}
          opts={{ renderer: "canvas" }}
          notMerge={true}
          lazyUpdate={true}
        />
      </ChartContainer>
    </WidgetContainer>
  );
}
