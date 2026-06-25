import styled from "styled-components";
import { FileCheck, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
`;

const StatCard = styled.div<{ $color?: string; $theme: DashboardStyleTokens }>`
  padding: 16px;
  background: ${(props) => props.$theme.background.hover};
  border-radius: 6px;
  border-left: 3px solid ${(props) => props.$color || props.$theme.accent};
  transition: all 0.3s ease;
`;

const StatHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
`;

const StatLabel = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 11px;
  color: ${(props) => props.$theme.text.secondary};
  transition: color 0.3s ease;
`;

const StatValue = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 24px;
  font-weight: 700;
  color: ${(props) => props.$theme.text.primary};
  transition: color 0.3s ease;
`;

const RequestList = styled.div<{ $theme: DashboardStyleTokens }>`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) => props.$theme.border.default};
    border-radius: 2px;

    &:hover {
      background: ${(props) => props.$theme.text.tertiary};
    }
  }
`;

const RequestItem = styled.div<{ $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: ${(props) => props.$theme.background.hover};
  border-radius: 6px;
  transition: all 0.3s ease;

  &:hover {
    background: ${(props) => props.$theme.background.secondary};
  }
`;

const RequestIconWrapper = styled.div<{ $status: string; $theme: DashboardStyleTokens }>`
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  flex-shrink: 0;
  background: ${(props) => {
    switch (props.$status) {
      case "pending":
        return `${props.$theme.status.warning}1A`;
      case "approved":
        return `${props.$theme.status.success}1A`;
      case "rejected":
        return `${props.$theme.status.error}1A`;
      default:
        return `${props.$theme.text.tertiary}1A`;
    }
  }};
  color: ${(props) => {
    switch (props.$status) {
      case "pending":
        return props.$theme.status.warning;
      case "approved":
        return props.$theme.status.success;
      case "rejected":
        return props.$theme.status.error;
      default:
        return props.$theme.text.secondary;
    }
  }};
  transition: all 0.3s ease;
`;

const RequestContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const RequestTitle = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 12px;
  font-weight: 500;
  color: ${(props) => props.$theme.text.primary};
  margin-bottom: 2px;
  transition: color 0.3s ease;
`;

const RequestTime = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 11px;
  color: ${(props) => props.$theme.text.tertiary};
  transition: color 0.3s ease;
`;

const StatusBadge = styled.span<{ $status: string; $theme: DashboardStyleTokens }>`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 500;
  background: ${(props) => {
    switch (props.$status) {
      case "pending":
        return `${props.$theme.status.warning}1A`;
      case "approved":
        return `${props.$theme.status.success}1A`;
      case "rejected":
        return `${props.$theme.status.error}1A`;
      default:
        return `${props.$theme.text.tertiary}1A`;
    }
  }};
  color: ${(props) => {
    switch (props.$status) {
      case "pending":
        return props.$theme.status.warning;
      case "approved":
        return props.$theme.status.success;
      case "rejected":
        return props.$theme.status.error;
      default:
        return props.$theme.text.secondary;
    }
  }};
  transition: all 0.3s ease;
`;

interface Request {
  id: string;
  title: string;
  status: "pending" | "approved" | "rejected";
  time: string;
}

const mockRequests: Request[] = [
  {
    id: "1",
    title: "GPU 리소스 증설 요청",
    status: "pending",
    time: "10분 전",
  },
  {
    id: "2",
    title: "새 저장소 생성 요청",
    status: "approved",
    time: "30분 전",
  },
  {
    id: "3",
    title: "서비스 권한 변경 요청",
    status: "approved",
    time: "1시간 전",
  },
  {
    id: "4",
    title: "API 키 발급 요청",
    status: "rejected",
    time: "2시간 전",
  },
];

interface RequestStatusProps {
  theme: DashboardStyleTokens;
}

export default function RequestStatus({ theme }: RequestStatusProps) {
  const getRequestIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock size={14} />;
      case "approved":
        return <CheckCircle size={14} />;
      case "rejected":
        return <XCircle size={14} />;
      default:
        return <AlertCircle size={14} />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "대기중";
      case "approved":
        return "승인됨";
      case "rejected":
        return "거부됨";
      default:
        return "알 수 없음";
    }
  };

  const pendingCount = mockRequests.filter(
    (r) => r.status === "pending"
  ).length;
  const approvedCount = mockRequests.filter(
    (r) => r.status === "approved"
  ).length;
  const rejectedCount = mockRequests.filter(
    (r) => r.status === "rejected"
  ).length;
  const totalCount = mockRequests.length;

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <FileCheck size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>요청 현황</WidgetTitle>
      </WidgetHeader>
      <StatsGrid>
        <StatCard $color={theme.status.warning} $theme={theme}>
          <StatHeader>
            <Clock size={14} color={theme.status.warning} />
            <StatLabel $theme={theme}>대기중</StatLabel>
          </StatHeader>
          <StatValue $theme={theme}>{pendingCount}</StatValue>
        </StatCard>
        <StatCard $color={theme.status.success} $theme={theme}>
          <StatHeader>
            <CheckCircle size={14} color={theme.status.success} />
            <StatLabel $theme={theme}>승인됨</StatLabel>
          </StatHeader>
          <StatValue $theme={theme}>{approvedCount}</StatValue>
        </StatCard>
      </StatsGrid>
      <RequestList $theme={theme}>
        {mockRequests.map((request) => (
          <RequestItem key={request.id} $theme={theme}>
            <RequestIconWrapper $status={request.status} $theme={theme}>
              {getRequestIcon(request.status)}
            </RequestIconWrapper>
            <RequestContent>
              <RequestTitle $theme={theme}>{request.title}</RequestTitle>
              <RequestTime $theme={theme}>{request.time}</RequestTime>
            </RequestContent>
            <StatusBadge $status={request.status} $theme={theme}>
              {getStatusLabel(request.status)}
            </StatusBadge>
          </RequestItem>
        ))}
      </RequestList>
    </WidgetContainer>
  );
}
