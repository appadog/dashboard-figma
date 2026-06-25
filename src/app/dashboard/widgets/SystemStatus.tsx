import styled from "styled-components";
import { Server, CheckCircle, AlertCircle, XCircle } from "lucide-react";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

const StatusList = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const StatusItem = styled.div<{ $status: "healthy" | "warning" | "error"; $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: ${(props) => {
    switch (props.$status) {
      case "healthy":
        return `${props.$theme.status.success}0D`;
      case "warning":
        return `${props.$theme.status.warning}0D`;
      case "error":
        return `${props.$theme.status.error}0D`;
    }
  }};
  border-radius: 8px;
  border: 1px solid
    ${(props) => {
      switch (props.$status) {
        case "healthy":
          return `${props.$theme.status.success}33`;
        case "warning":
          return `${props.$theme.status.warning}33`;
        case "error":
          return `${props.$theme.status.error}33`;
      }
    }};
  transition: all 0.3s ease;
`;

const StatusIconWrapper = styled.div<{
  $status: "healthy" | "warning" | "error";
  $theme: DashboardStyleTokens;
}>`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  flex-shrink: 0;
  background: ${(props) => {
    switch (props.$status) {
      case "healthy":
        return props.$theme.status.success;
      case "warning":
        return props.$theme.status.warning;
      case "error":
        return props.$theme.status.error;
    }
  }};
  color: #ffffff;
  transition: all 0.3s ease;
`;

const StatusContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const StatusTitle = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 13px;
  font-weight: 500;
  color: ${(props) => props.$theme.text.primary};
  margin-bottom: 4px;
  transition: color 0.3s ease;
`;

const StatusDescription = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 11px;
  color: ${(props) => props.$theme.text.secondary};
  transition: color 0.3s ease;
`;

const StatusBadge = styled.span<{
  $status: "healthy" | "warning" | "error";
  $theme: DashboardStyleTokens;
}>`
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  background: ${(props) => {
    switch (props.$status) {
      case "healthy":
        return props.$theme.status.success;
      case "warning":
        return props.$theme.status.warning;
      case "error":
        return props.$theme.status.error;
    }
  }};
  color: #ffffff;
  flex-shrink: 0;
  transition: all 0.3s ease;
`;

interface SystemStatusItem {
  id: string;
  title: string;
  description: string;
  status: "healthy" | "warning" | "error";
}

const mockStatus: SystemStatusItem[] = [
  {
    id: "1",
    title: "API 서버",
    description: "정상 작동 중 (응답시간: 45ms)",
    status: "healthy",
  },
  {
    id: "2",
    title: "데이터베이스",
    description: "연결 풀 사용률 75%",
    status: "warning",
  },
  {
    id: "3",
    title: "스토리지",
    description: "정상 작동 중 (사용률: 52%)",
    status: "healthy",
  },
  {
    id: "4",
    title: "GPU 클러스터",
    description: "정상 작동 중 (가용률: 68%)",
    status: "healthy",
  },
];

interface SystemStatusProps {
  theme: DashboardStyleTokens;
}

export default function SystemStatus({ theme }: SystemStatusProps) {
  const getStatusIcon = (status: "healthy" | "warning" | "error") => {
    switch (status) {
      case "healthy":
        return <CheckCircle size={18} />;
      case "warning":
        return <AlertCircle size={18} />;
      case "error":
        return <XCircle size={18} />;
    }
  };

  const getStatusLabel = (status: "healthy" | "warning" | "error") => {
    switch (status) {
      case "healthy":
        return "정상";
      case "warning":
        return "주의";
      case "error":
        return "오류";
    }
  };

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <Server size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>시스템 상태</WidgetTitle>
      </WidgetHeader>
      <StatusList>
        {mockStatus.map((item) => (
          <StatusItem key={item.id} $status={item.status} $theme={theme}>
            <StatusIconWrapper $status={item.status} $theme={theme}>
              {getStatusIcon(item.status)}
            </StatusIconWrapper>
            <StatusContent>
              <StatusTitle $theme={theme}>{item.title}</StatusTitle>
              <StatusDescription $theme={theme}>{item.description}</StatusDescription>
            </StatusContent>
            <StatusBadge $status={item.status} $theme={theme}>
              {getStatusLabel(item.status)}
            </StatusBadge>
          </StatusItem>
        ))}
      </StatusList>
    </WidgetContainer>
  );
}
