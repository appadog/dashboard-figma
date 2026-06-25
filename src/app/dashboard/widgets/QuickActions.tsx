import styled from "styled-components";
import { Plus, GitBranch, Upload, Zap, Play, Settings } from "lucide-react";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  flex: 1;
`;

const ActionButton = styled.button<{ $color: string; $theme: DashboardStyleTokens }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 16px;
  background: linear-gradient(135deg, ${(props) => props.$color}15, ${(props) => props.$color}05);
  border: 1px solid ${(props) => props.$color}30;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, ${(props) => props.$color}20, transparent);
    transition: left 0.5s;
  }

  &:hover {
    background: linear-gradient(135deg, ${(props) => props.$color}25, ${(props) => props.$color}10);
    border-color: ${(props) => props.$color};
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 8px 16px ${(props) => props.$color}30, 0 0 20px ${(props) => props.$color}15;

    &::before {
      left: 100%;
    }

    .icon-wrapper {
      transform: scale(1.1) rotate(5deg);
      box-shadow: 0 4px 12px ${(props) => props.$color}50;
    }
  }

  .icon-wrapper {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: linear-gradient(135deg, ${(props) => props.$color}, ${(props) => props.$color}cc);
    color: #ffffff;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 2px 8px ${(props) => props.$color}40;
  }

  .label {
    font-size: 12px;
    font-weight: 600;
    color: ${(props) => props.$theme.text.primary};
    text-align: center;
    transition: color 0.3s ease;
  }
`;

interface QuickActionsProps {
  theme: DashboardStyleTokens;
}

export default function QuickActions({ theme }: QuickActionsProps) {
  const actions = [
    {
      icon: <Plus size={20} />,
      label: "새 Repository",
      color: "#009178",
    },
    {
      icon: <GitBranch size={20} />,
      label: "버전 관리",
      color: "#3b82f6",
    },
    {
      icon: <Upload size={20} />,
      label: "파일 업로드",
      color: "#8b5cf6",
    },
    {
      icon: <Play size={20} />,
      label: "서비스 시작",
      color: "#22c55e",
    },
  ];

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <Zap size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>빠른 작업</WidgetTitle>
      </WidgetHeader>
      <ActionsGrid>
        {actions.map((action, index) => (
          <ActionButton key={index} $color={action.color} $theme={theme}>
            <div className="icon-wrapper">{action.icon}</div>
            <span className="label">{action.label}</span>
          </ActionButton>
        ))}
      </ActionsGrid>
    </WidgetContainer>
  );
}
