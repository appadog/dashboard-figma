import { useRef, useEffect } from "react";
import styled from "styled-components";
import { PieChart } from "lucide-react";
import ReactEChartsCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { PieChart as EChartsPie } from "echarts/charts";
import {
  TooltipComponent,
  LegendComponent,
  TitleComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

echarts.use([
  EChartsPie,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
  CanvasRenderer,
]);

const ChartContainer = styled.div`
  flex: 1;
  min-height: 180px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-top: 12px;
`;

const StatItem = styled.div<{ $color: string; $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: linear-gradient(135deg, ${(props) => props.$theme.background.hover}, ${(props) => props.$theme.background.secondary});
  border-radius: 8px;
  border: 1px solid ${(props) => props.$theme.border.light};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: ${(props) => props.$color};
    border-radius: 8px 0 0 8px;
  }

  &:hover {
    transform: translateX(4px);
    box-shadow: 0 2px 8px ${(props) => props.$color}20;
    border-color: ${(props) => props.$color}40;
  }
`;

const ColorDot = styled.div<{ $color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${(props) => props.$color};
  flex-shrink: 0;
  box-shadow: 0 0 0 3px ${(props) => props.$color}20;
`;

const StatContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const StatLabel = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 11px;
  color: ${(props) => props.$theme.text.secondary};
  margin-bottom: 2px;
  transition: color 0.3s ease;
`;

const StatValue = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 16px;
  font-weight: 700;
  color: ${(props) => props.$theme.text.primary};
  transition: color 0.3s ease;
`;

interface ServiceDistributionProps {
  theme: DashboardStyleTokens;
}

export default function ServiceDistribution({
  theme,
}: ServiceDistributionProps) {
  const chartRef = useRef<ReactEChartsCore>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      chartRef.current?.getEchartsInstance()?.resize();
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  const data = [
    { name: "AI Model", value: 12, color: theme.chart.primary },
    { name: "Workflow", value: 8, color: theme.chart.secondary },
    { name: "Data Pipeline", value: 6, color: theme.chart.tertiary },
    { name: "API Service", value: 4, color: theme.status.info },
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);

  const option = {
    tooltip: {
      trigger: "item",
      backgroundColor: theme.background.card,
      borderColor: theme.border.default,
      borderWidth: 1,
      textStyle: {
        color: theme.text.primary,
        fontSize: 12,
      },
      formatter: "{a} <br/>{b}: {c} ({d}%)",
      confine: true,
    },
    legend: {
      show: false,
    },
    series: [
      {
        name: "서비스 타입",
        type: "pie",
        radius: ["45%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: theme.background.card,
          borderWidth: 3,
        },
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: "bold",
            color: theme.text.primary,
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.3)",
          },
        },
        labelLine: {
          show: false,
        },
        data: data.map((item) => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color: item.color,
          },
        })),
      },
    ],
  };

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <PieChart size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>서비스 타입 분포</WidgetTitle>
      </WidgetHeader>
      <ChartContainer>
        <ReactEChartsCore
          ref={chartRef}
          echarts={echarts}
          option={option}
          style={{ height: "180px", width: "100%" }}
          opts={{ renderer: "canvas" }}
          notMerge={true}
          lazyUpdate={true}
          onChartReady={(instance) => {
            setTimeout(() => instance.resize(), 50);
          }}
        />
      </ChartContainer>
      <StatsGrid>
        {data.map((item, index) => (
          <StatItem key={index} $color={item.color} $theme={theme}>
            <ColorDot $color={item.color} />
            <StatContent>
              <StatLabel $theme={theme}>{item.name}</StatLabel>
              <StatValue $theme={theme}>
                {item.value} ({Math.round((item.value / total) * 100)}%)
              </StatValue>
            </StatContent>
          </StatItem>
        ))}
      </StatsGrid>
    </WidgetContainer>
  );
}
