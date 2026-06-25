import styled from "styled-components";
import { Clock, GitCommit, Upload, Play, Square } from "lucide-react";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

const ActivityList = styled.div<{ $theme: DashboardStyleTokens }>`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;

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

const ActivityItem = styled.div<{ $theme: DashboardStyleTokens }>`
  display: flex;
  gap: 12px;
  padding: 12px;
  background: ${(props) => props.$theme.background.hover};
  border-radius: 6px;
  transition: all 0.3s ease;

  &:hover {
    background: ${(props) => props.$theme.background.secondary};
  }
`;

const ActivityIconWrapper = styled.div<{ $type: string; $theme: DashboardStyleTokens }>`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  flex-shrink: 0;
  background: ${(props) => {
    switch (props.$type) {
      case "commit":
        return `${props.$theme.chart.primary}1A`;
      case "upload":
        return `${props.$theme.chart.secondary}1A`;
      case "start":
        return `${props.$theme.status.success}1A`;
      case "stop":
        return `${props.$theme.status.error}1A`;
      default:
        return `${props.$theme.text.tertiary}1A`;
    }
  }};
  color: ${(props) => {
    switch (props.$type) {
      case "commit":
        return props.$theme.chart.primary;
      case "upload":
        return props.$theme.chart.secondary;
      case "start":
        return props.$theme.status.success;
      case "stop":
        return props.$theme.status.error;
      default:
        return props.$theme.text.secondary;
    }
  }};
  transition: all 0.3s ease;
`;

const ActivityContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const ActivityTitle = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 13px;
  font-weight: 500;
  color: ${(props) => props.$theme.text.primary};
  margin-bottom: 4px;
  transition: color 0.3s ease;
`;

const ActivityDescription = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 12px;
  color: ${(props) => props.$theme.text.secondary};
  margin-bottom: 4px;
  transition: color 0.3s ease;
`;

const ActivityTime = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 11px;
  color: ${(props) => props.$theme.text.tertiary};
  transition: color 0.3s ease;
`;

interface Activity {
  id: string;
  type: "commit" | "upload" | "start" | "stop";
  title: string;
  description: string;
  time: string;
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "commit",
    title: "새로운 커밋 푸시됨",
    description: "my-ai-model 저장소에 새로운 변경사항이 반영되었습니다",
    time: "5분 전",
  },
  {
    id: "2",
    type: "start",
    title: "워크플로우 시작됨",
    description: "RAG 시스템이 성공적으로 시작되었습니다",
    time: "15분 전",
  },
  {
    id: "3",
    type: "upload",
    title: "ZIP 파일 업로드 완료",
    description: "새로운 데이터셋이 업로드되었습니다 (2.4 GB)",
    time: "1시간 전",
  },
  {
    id: "4",
    type: "stop",
    title: "서비스 중지됨",
    description: "리소스 최적화를 위해 test-model 서비스가 중지되었습니다",
    time: "2시간 전",
  },
  {
    id: "5",
    type: "commit",
    title: "버전 업데이트",
    description: "v2.3.1로 업데이트되었습니다",
    time: "3시간 전",
  },
  {
    id: "6",
    type: "start",
    title: "모델 배포 완료",
    description: "새로운 모델이 프로덕션 환경에 배포되었습니다",
    time: "5시간 전",
  },
];

interface RecentActivityProps {
  theme: DashboardStyleTokens;
}

export default function RecentActivity({ theme }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "commit":
        return <GitCommit size={16} />;
      case "upload":
        return <Upload size={16} />;
      case "start":
        return <Play size={16} />;
      case "stop":
        return <Square size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <Clock size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>최근 작업 현황</WidgetTitle>
      </WidgetHeader>
      <ActivityList $theme={theme}>
        {mockActivities.map((activity) => (
          <ActivityItem key={activity.id} $theme={theme}>
            <ActivityIconWrapper $type={activity.type} $theme={theme}>
              {getActivityIcon(activity.type)}
            </ActivityIconWrapper>
            <ActivityContent>
              <ActivityTitle $theme={theme}>{activity.title}</ActivityTitle>
              <ActivityDescription $theme={theme}>
                {activity.description}
              </ActivityDescription>
              <ActivityTime $theme={theme}>{activity.time}</ActivityTime>
            </ActivityContent>
          </ActivityItem>
        ))}
      </ActivityList>
    </WidgetContainer>
  );
}
