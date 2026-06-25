import { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import GridLayout, { Layout } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import ResourceMonitor from "./widgets/ResourceMonitor";
import RecentActivity from "./widgets/RecentActivity";
import NoticeBoard from "./widgets/NoticeBoard";
import RequestStatus from "./widgets/RequestStatus";
import QuickActions from "./widgets/QuickActions";
import RepositoryStats from "./widgets/RepositoryStats";
import SystemStatus from "./widgets/SystemStatus";
import UsageTrends from "./widgets/UsageTrends";
import RecentDeployments from "./widgets/RecentDeployments";
import ServiceDistribution from "./widgets/ServiceDistribution";
import ThemeSelector from "./components/ThemeSelector";
import {
  DashboardTheme,
  getDashboardTheme,
  DashboardStyleTokens,
} from "./dashboardStyleTokens";
import { RotateCcw, ArrowLeft } from "lucide-react";

const Container = styled.div<{ $theme: DashboardStyleTokens }>`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${(props) => props.$theme.background.primary};
  transition: background 0.3s ease;
`;

const HeaderWrapper = styled.div<{ $theme: DashboardStyleTokens }>`
  padding: 16px 24px 12px 24px;
  border-bottom: 1px solid ${(props) => props.$theme.border.default};
  background: ${(props) => props.$theme.background.secondary};
  transition: all 0.3s ease;
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const BackButton = styled.button<{ $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid ${(props) => props.$theme.border.default};
  border-radius: 6px;
  background: ${(props) => props.$theme.background.secondary};
  color: ${(props) => props.$theme.text.secondary};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${(props) => props.$theme.background.hover};
    border-color: ${(props) => props.$theme.accent};
    color: ${(props) => props.$theme.accent};
  }
`;

const HeaderInfo = styled.div``;

const Title = styled.h1<{ $theme: DashboardStyleTokens }>`
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.$theme.text.primary};
  margin: 0 0 2px 0;
  transition: color 0.3s ease;
`;

const Subtitle = styled.p<{ $theme: DashboardStyleTokens }>`
  font-size: 12px;
  color: ${(props) => props.$theme.text.secondary};
  margin: 0;
  transition: color 0.3s ease;
`;

const Content = styled.div`
  flex: 1;
  padding: 24px;
  overflow: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;

    &:hover {
      background: rgba(0, 0, 0, 0.3);
    }
  }
`;

const GridContainer = styled.div`
  .react-grid-item {
    transition: all 200ms ease;
    transition-property: left, top, width, height;
  }

  .react-grid-item > div {
    height: 100%;
    width: 100%;
  }

  .drag-handle {
    cursor: grab;
    user-select: none;

    &:active {
      cursor: grabbing;
    }
  }

  .react-grid-item.react-grid-placeholder {
    background: rgba(0, 145, 120, 0.15);
    border-radius: 8px;
    opacity: 0.2;
    transition-duration: 100ms;
    z-index: 2;
    user-select: none;
  }

  .react-grid-item > .react-resizable-handle {
    position: absolute;
    width: 20px;
    height: 20px;
  }

  .react-grid-item > .react-resizable-handle::after {
    content: "";
    position: absolute;
    right: 3px;
    bottom: 3px;
    width: 8px;
    height: 8px;
    border-right: 2px solid rgba(0, 0, 0, 0.4);
    border-bottom: 2px solid rgba(0, 0, 0, 0.4);
  }

  .react-grid-item.resizing {
    transition: none;
    z-index: 100;
    opacity: 0.9;
  }

  .react-grid-item.static {
    background: none;
  }

  .react-grid-item.react-draggable-dragging {
    transition: none;
    z-index: 100;
    opacity: 0.8;
  }
`;

const ResetButton = styled.button<{ $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: ${(props) => props.$theme.background.secondary};
  border: 1px solid ${(props) => props.$theme.border.default};
  border-radius: 6px;
  color: ${(props) => props.$theme.text.secondary};
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${(props) => props.$theme.background.hover};
    border-color: ${(props) => props.$theme.accent};
    color: ${(props) => props.$theme.accent};
  }
`;

const STORAGE_KEY = "dashboard-layout";
const THEME_STORAGE_KEY = "dashboard-theme";

const defaultLayout: Layout[] = [
  { i: "quick-actions", x: 0, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
  { i: "repo-stats", x: 3, y: 0, w: 3, h: 3, minW: 3, minH: 3 },
  { i: "resource", x: 6, y: 0, w: 6, h: 4, minW: 3, minH: 3 },
  { i: "system-status", x: 0, y: 3, w: 3, h: 4, minW: 3, minH: 3 },
  { i: "request", x: 3, y: 3, w: 3, h: 4, minW: 3, minH: 3 },
  { i: "service-distribution", x: 0, y: 7, w: 3, h: 4, minW: 3, minH: 3 },
  { i: "usage-trends", x: 3, y: 7, w: 6, h: 4, minW: 4, minH: 3 },
  { i: "activity", x: 9, y: 7, w: 3, h: 4, minW: 3, minH: 3 },
  { i: "deployments", x: 6, y: 4, w: 3, h: 3, minW: 3, minH: 3 },
  { i: "notice", x: 9, y: 4, w: 3, h: 3, minW: 3, minH: 2 },
];

const loadLayout = (): Layout[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error("Failed to load layout:", error);
  }
  return defaultLayout;
};

const saveLayout = (layout: Layout[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
  } catch (error) {
    console.error("Failed to save layout:", error);
  }
};

const loadTheme = (): DashboardTheme => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved) {
      return saved as DashboardTheme;
    }
  } catch (error) {
    console.error("Failed to load theme:", error);
  }
  return "light";
};

const saveTheme = (theme: DashboardTheme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error("Failed to save theme:", error);
  }
};

interface DashboardProps {
  onBack: () => void;
}

export default function Dashboard({ onBack }: DashboardProps) {
  const [layout, setLayout] = useState<Layout[]>(loadLayout);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [currentTheme, setCurrentTheme] =
    useState<DashboardTheme>(loadTheme);
  const containerRef = useRef<HTMLDivElement>(null);

  const theme = getDashboardTheme(currentTheme);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width && width > 0) setContainerWidth(width);
    });

    observer.observe(el);
    // initial read
    if (el.offsetWidth > 0) setContainerWidth(el.offsetWidth);

    return () => observer.disconnect();
  }, []);

  const handleLayoutChange = (newLayout: Layout[]) => {
    setLayout(newLayout);
    saveLayout(newLayout);
  };

  const handleResetLayout = () => {
    setLayout(defaultLayout);
    saveLayout(defaultLayout);
  };

  const handleThemeChange = (newTheme: DashboardTheme) => {
    setCurrentTheme(newTheme);
    saveTheme(newTheme);
  };

  return (
    <Container $theme={theme}>
      <HeaderWrapper $theme={theme}>
        <HeaderContent>
          <HeaderLeft>
            <BackButton $theme={theme} onClick={onBack}>
              <ArrowLeft size={16} />
            </BackButton>
            <HeaderInfo>
              <Title $theme={theme}>대시보드</Title>
              <Subtitle $theme={theme}>
                나의 작업 현황을 한눈에 확인하세요
              </Subtitle>
            </HeaderInfo>
          </HeaderLeft>
          <HeaderRight>
            <ThemeSelector
              currentTheme={currentTheme}
              onThemeChange={handleThemeChange}
            />
            <ResetButton $theme={theme} onClick={handleResetLayout}>
              <RotateCcw size={14} />
              레이아웃 초기화
            </ResetButton>
          </HeaderRight>
        </HeaderContent>
      </HeaderWrapper>
      <Content ref={containerRef}>
        <GridContainer>
          <GridLayout
            className="layout"
            layout={layout}
            cols={12}
            rowHeight={80}
            width={containerWidth}
            onLayoutChange={handleLayoutChange}
            draggableHandle=".drag-handle"
            isDraggable={true}
            isResizable={true}
            compactType="vertical"
            preventCollision={false}
            margin={[16, 16]}
            useCSSTransforms={true}
            draggableOpts={{ enableUserSelectHack: false }}
          >
            <div key="quick-actions">
              <QuickActions theme={theme} />
            </div>
            <div key="repo-stats">
              <RepositoryStats theme={theme} />
            </div>
            <div key="resource">
              <ResourceMonitor theme={theme} />
            </div>
            <div key="system-status">
              <SystemStatus theme={theme} />
            </div>
            <div key="request">
              <RequestStatus theme={theme} />
            </div>
            <div key="service-distribution">
              <ServiceDistribution theme={theme} />
            </div>
            <div key="usage-trends">
              <UsageTrends theme={theme} />
            </div>
            <div key="activity">
              <RecentActivity theme={theme} />
            </div>
            <div key="deployments">
              <RecentDeployments theme={theme} />
            </div>
            <div key="notice">
              <NoticeBoard theme={theme} />
            </div>
          </GridLayout>
        </GridContainer>
      </Content>
    </Container>
  );
}
