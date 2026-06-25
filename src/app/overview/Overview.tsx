import { useState } from "react";
import styled from "styled-components";
import { ArrowLeft, Calendar as CalendarIcon, TrendingUp, TrendingDown, Users, FolderKanban, MessageSquare, Bell } from "lucide-react";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
    background-size: 40px 40px;
    opacity: 0.3;
    animation: drift 60s linear infinite;
  }

  @keyframes drift {
    from {
      transform: translate(0, 0);
    }
    to {
      transform: translate(40px, 40px);
    }
  }
`;

const Header = styled.div`
  padding: 20px 32px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
  z-index: 1;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-2px);
  }
`;

const HeaderTitle = styled.div`
  flex: 1;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 4px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
`;

const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 24px 32px;
  position: relative;
  z-index: 1;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4px;

    &:hover {
      background: rgba(255, 255, 255, 0.5);
    }
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
`;

const MetricCard = styled.div<{ $color: string; $span?: number }>`
  grid-column: span ${props => props.$span || 3};
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => props.$color};
    box-shadow: 0 0 20px ${props => props.$color};
  }

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.3);
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }
`;

const MetricLabel = styled.div`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const MetricValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 8px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
`;

const MetricChange = styled.div<{ $positive: boolean }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: ${props => props.$positive ? "#34d399" : "#fca5a5"};
  font-weight: 500;
  background: ${props => props.$positive ? "rgba(52, 211, 153, 0.15)" : "rgba(252, 165, 165, 0.15)"};
  padding: 4px 8px;
  border-radius: 6px;
  backdrop-filter: blur(10px);
  width: fit-content;
`;

const ProgressCard = styled(MetricCard)`
  grid-column: span 4;
  display: flex;
  flex-direction: column;
`;

const ProgressHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const ProgressTitle = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
`;

const ProgressBadge = styled.div<{ $color: string }>`
  padding: 4px 12px;
  border-radius: 12px;
  background: ${props => props.$color}40;
  backdrop-filter: blur(10px);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid ${props => props.$color}60;
`;

const ProgressBarContainer = styled.div`
  margin-bottom: 12px;
`;

const ProgressBar = styled.div`
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
`;

const ProgressFill = styled.div<{ $width: number; $color: string }>`
  height: 100%;
  width: ${props => props.$width}%;
  background: ${props => props.$color};
  border-radius: 4px;
  transition: width 0.3s;
`;

const ProgressLabel = styled.div`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: space-between;
`;

const CalendarCard = styled(MetricCard)`
  grid-column: span 4;
`;

const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const CalendarMonth = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
`;

const CalendarNav = styled.div`
  display: flex;
  gap: 8px;
`;

const CalendarButton = styled.button`
  width: 28px;
  height: 28px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #ffffff;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
  }
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
`;

const CalendarDay = styled.div<{ $isToday?: boolean; $isSelected?: boolean }>`
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  border-radius: 6px;
  cursor: pointer;
  color: #ffffff;
  background: ${props => props.$isSelected ? "rgba(0, 145, 120, 0.8)" : props.$isToday ? "rgba(99, 102, 241, 0.8)" : "transparent"};
  font-weight: ${props => props.$isToday || props.$isSelected ? "600" : "400"};
  backdrop-filter: ${props => props.$isToday || props.$isSelected ? "blur(10px)" : "none"};

  &:hover {
    background: ${props => props.$isSelected ? "rgba(0, 145, 120, 0.9)" : "rgba(255, 255, 255, 0.15)"};
  }
`;

const CalendarDayName = styled(CalendarDay)`
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
  cursor: default;
  font-size: 11px;

  &:hover {
    background: transparent;
  }
`;

const SectionTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin: 32px 0 16px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

const ViewAllButton = styled.button`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

const ListCard = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const ListItem = styled.div`
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  gap: 12px;
  transition: background 0.2s;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const ListItemIcon = styled.div<{ $color: string }>`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: ${props => props.$color}40;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  border: 1px solid ${props => props.$color}60;
`;

const ListItemContent = styled.div`
  flex: 1;
`;

const ListItemTitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  margin-bottom: 4px;
`;

const ListItemSubtitle = styled.div`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
`;

const ListItemBadge = styled.div<{ $color: string }>`
  padding: 4px 10px;
  border-radius: 6px;
  background: ${props => props.$color}40;
  backdrop-filter: blur(10px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  border: 1px solid ${props => props.$color}60;
`;

interface OverviewProps {
  onBack: () => void;
}

export default function Overview({ onBack }: OverviewProps) {
  const [selectedDate, setSelectedDate] = useState(23);

  const metrics = [
    { label: "진행중인 프로젝트", value: "12", change: "+2", positive: true, color: "#6366f1" },
    { label: "완료된 태스크", value: "148", change: "+24", positive: true, color: "#10b981" },
    { label: "팀 멤버", value: "32", change: "+4", positive: true, color: "#f59e0b" },
    { label: "이번 주 마감", value: "8", change: "-2", positive: false, color: "#ef4444" },
  ];

  const progressItems = [
    { title: "UI/UX 디자인", progress: 75, color: "#6366f1", status: "진행중" },
    { title: "백엔드 개발", progress: 60, color: "#10b981", status: "진행중" },
    { title: "프론트엔드 개발", progress: 85, color: "#f59e0b", status: "거의 완료" },
  ];

  const projects = [
    { id: 1, name: "웹사이트 리뉴얼 프로젝트", team: "디자인팀", status: "진행중", color: "#6366f1" },
    { id: 2, name: "모바일 앱 개발", team: "개발팀", status: "검토중", color: "#10b981" },
    { id: 3, name: "AI 챗봇 통합", team: "AI팀", status: "시작 전", color: "#f59e0b" },
    { id: 4, name: "데이터 분석 대시보드", team: "데이터팀", status: "진행중", color: "#6366f1" },
  ];

  const activities = [
    { id: 1, title: "새로운 디자인 시안이 업로드되었습니다", time: "10분 전", icon: <MessageSquare size={18} />, color: "#6366f1" },
    { id: 2, title: "개발 스프린트가 완료되었습니다", time: "1시간 전", icon: <Bell size={18} />, color: "#10b981" },
    { id: 3, title: "5개의 새로운 태스크가 할당되었습니다", time: "3시간 전", icon: <FolderKanban size={18} />, color: "#f59e0b" },
  ];

  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <Container>
      <Header>
        <BackButton onClick={onBack}>
          <ArrowLeft size={18} />
        </BackButton>
        <HeaderTitle>
          <Title>프로젝트 오버뷰</Title>
          <Subtitle>전체 프로젝트 현황을 한눈에 확인하세요</Subtitle>
        </HeaderTitle>
      </Header>
      <Content>
        <Grid>
          {metrics.map((metric, index) => (
            <MetricCard key={index} $color={metric.color}>
              <MetricLabel>{metric.label}</MetricLabel>
              <MetricValue>{metric.value}</MetricValue>
              <MetricChange $positive={metric.positive}>
                {metric.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {metric.change}
              </MetricChange>
            </MetricCard>
          ))}

          {progressItems.map((item, index) => (
            <ProgressCard key={index} $color={item.color}>
              <ProgressHeader>
                <ProgressTitle>{item.title}</ProgressTitle>
                <ProgressBadge $color={item.color}>{item.status}</ProgressBadge>
              </ProgressHeader>
              <ProgressBarContainer>
                <ProgressBar>
                  <ProgressFill $width={item.progress} $color={item.color} />
                </ProgressBar>
                <ProgressLabel>
                  <span>{item.progress}% 완료</span>
                  <span>{100 - item.progress}% 남음</span>
                </ProgressLabel>
              </ProgressBarContainer>
            </ProgressCard>
          ))}

          <CalendarCard $color="#6366f1" $span={12}>
            <CalendarHeader>
              <CalendarMonth>
                <CalendarIcon size={18} style={{ display: "inline", marginRight: "8px" }} />
                2025년 1월
              </CalendarMonth>
              <CalendarNav>
                <CalendarButton>&lt;</CalendarButton>
                <CalendarButton>&gt;</CalendarButton>
              </CalendarNav>
            </CalendarHeader>
            <CalendarGrid>
              {dayNames.map((day, i) => (
                <CalendarDayName key={i}>{day}</CalendarDayName>
              ))}
              {days.map((day) => (
                <CalendarDay
                  key={day}
                  $isToday={day === 15}
                  $isSelected={day === selectedDate}
                  onClick={() => setSelectedDate(day)}
                >
                  {day}
                </CalendarDay>
              ))}
            </CalendarGrid>
          </CalendarCard>
        </Grid>

        <SectionTitle>
          <span>진행중인 프로젝트</span>
          <ViewAllButton>전체 보기 →</ViewAllButton>
        </SectionTitle>
        <ListCard>
          {projects.map((project) => (
            <ListItem key={project.id}>
              <ListItemIcon $color={project.color}>
                <FolderKanban size={18} />
              </ListItemIcon>
              <ListItemContent>
                <ListItemTitle>{project.name}</ListItemTitle>
                <ListItemSubtitle>{project.team}</ListItemSubtitle>
              </ListItemContent>
              <ListItemBadge $color={project.color}>{project.status}</ListItemBadge>
            </ListItem>
          ))}
        </ListCard>

        <SectionTitle>
          <span>최근 활동</span>
          <ViewAllButton>전체 보기 →</ViewAllButton>
        </SectionTitle>
        <ListCard>
          {activities.map((activity) => (
            <ListItem key={activity.id}>
              <ListItemIcon $color={activity.color}>
                {activity.icon}
              </ListItemIcon>
              <ListItemContent>
                <ListItemTitle>{activity.title}</ListItemTitle>
                <ListItemSubtitle>{activity.time}</ListItemSubtitle>
              </ListItemContent>
            </ListItem>
          ))}
        </ListCard>
      </Content>
    </Container>
  );
}
