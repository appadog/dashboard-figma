import styled from "styled-components";
import { Database, Play, Square, Package } from "lucide-react";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  flex: 1;
`;

const StatCard = styled.div<{ $color: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  background: linear-gradient(
    135deg,
    ${(props) => props.$color}08 0%,
    ${(props) => props.$color}03 100%
  );
  border-radius: 8px;
  border: 1px solid ${(props) => props.$color}20;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -50%;
    right: -50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      circle,
      ${(props) => props.$color}15 0%,
      transparent 70%
    );
  }
`;

const StatIconWrapper = styled.div<{ $color: string }>`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: ${(props) => props.$color};
  color: #ffffff;
  margin-bottom: 12px;
  position: relative;
  z-index: 1;
`;

const StatValue = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 28px;
  font-weight: 700;
  color: ${(props) => props.$theme.text.primary};
  margin-bottom: 4px;
  position: relative;
  z-index: 1;
  transition: color 0.3s ease;
`;

const StatLabel = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 12px;
  color: ${(props) => props.$theme.text.secondary};
  text-align: center;
  position: relative;
  z-index: 1;
  transition: color 0.3s ease;
`;

interface RepositoryStatsProps {
  theme: DashboardStyleTokens;
}

export default function RepositoryStats({ theme }: RepositoryStatsProps) {
  const stats = [
    {
      icon: <Database size={20} />,
      value: "24",
      label: "전체 Repository",
      color: "#009178",
    },
    {
      icon: <Play size={20} />,
      value: "12",
      label: "실행 중",
      color: "#22c55e",
    },
    {
      icon: <Square size={20} />,
      value: "8",
      label: "중지됨",
      color: "#ef4444",
    },
    {
      icon: <Package size={20} />,
      value: "4",
      label: "배포 대기",
      color: "#f59e0b",
    },
  ];

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <Database size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>Repository 통계</WidgetTitle>
      </WidgetHeader>
      <StatsGrid>
        {stats.map((stat, index) => (
          <StatCard key={index} $color={stat.color}>
            <StatIconWrapper $color={stat.color}>
              {stat.icon}
            </StatIconWrapper>
            <StatValue $theme={theme}>{stat.value}</StatValue>
            <StatLabel $theme={theme}>{stat.label}</StatLabel>
          </StatCard>
        ))}
      </StatsGrid>
    </WidgetContainer>
  );
}
