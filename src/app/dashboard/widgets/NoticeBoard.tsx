import styled from "styled-components";
import { Bell, ChevronRight } from "lucide-react";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

const NoticeList = styled.div<{ $theme: DashboardStyleTokens }>`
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

const NoticeItem = styled.button<{ $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: transparent;
  border: none;
  border-radius: 6px;
  transition: all 0.3s ease;
  cursor: pointer;
  text-align: left;

  &:hover {
    background: ${(props) => props.$theme.background.hover};
  }
`;

const NoticeContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const NoticeTitle = styled.div<{ $isNew?: boolean; $theme: DashboardStyleTokens }>`
  font-size: 13px;
  font-weight: 500;
  color: ${(props) => props.$theme.text.primary};
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: color 0.3s ease;

  ${(props) =>
    props.$isNew &&
    `
    &::before {
      content: 'N';
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 3px;
      background: ${props.$theme.accent};
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
    }
  `}
`;

const NoticeDate = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 11px;
  color: ${(props) => props.$theme.text.tertiary};
  transition: color 0.3s ease;
`;

const ViewAllButton = styled.button<{ $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px;
  margin-top: 12px;
  background: transparent;
  border: 1px solid ${(props) => props.$theme.border.default};
  border-radius: 6px;
  color: ${(props) => props.$theme.text.secondary};
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${(props) => props.$theme.background.hover};
    border-color: ${(props) => props.$theme.accent};
    color: ${(props) => props.$theme.accent};
  }
`;

interface Notice {
  id: string;
  title: string;
  date: string;
  isNew: boolean;
}

const mockNotices: Notice[] = [
  {
    id: "1",
    title: "시스템 정기 점검 안내 (2026-05-01)",
    date: "2026-04-28",
    isNew: true,
  },
  {
    id: "2",
    title: "새로운 GPU 타입 V100 추가",
    date: "2026-04-27",
    isNew: true,
  },
  {
    id: "3",
    title: "API 버전 2.0 업데이트 사항",
    date: "2026-04-25",
    isNew: false,
  },
  {
    id: "4",
    title: "보안 업데이트 완료 안내",
    date: "2026-04-23",
    isNew: false,
  },
  {
    id: "5",
    title: "리소스 사용 정책 변경 안내",
    date: "2026-04-20",
    isNew: false,
  },
];

interface NoticeBoardProps {
  theme: DashboardStyleTokens;
}

export default function NoticeBoard({ theme }: NoticeBoardProps) {
  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <Bell size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>공지사항</WidgetTitle>
      </WidgetHeader>
      <NoticeList $theme={theme}>
        {mockNotices.map((notice) => (
          <NoticeItem key={notice.id} $theme={theme}>
            <NoticeContent>
              <NoticeTitle $isNew={notice.isNew} $theme={theme}>
                {notice.title}
              </NoticeTitle>
              <NoticeDate $theme={theme}>{notice.date}</NoticeDate>
            </NoticeContent>
            <ChevronRight size={16} color={theme.text.tertiary} />
          </NoticeItem>
        ))}
      </NoticeList>
      <ViewAllButton $theme={theme}>
        전체 보기
        <ChevronRight size={14} />
      </ViewAllButton>
    </WidgetContainer>
  );
}
