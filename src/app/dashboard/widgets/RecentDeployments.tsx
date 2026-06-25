import styled from "styled-components";
import { Rocket, CheckCircle, Clock, XCircle } from "lucide-react";
import { DashboardStyleTokens } from "../dashboardStyleTokens";
import { WidgetContainer, WidgetHeader, WidgetTitle, IconWrapper } from "./styles";

const DeploymentList = styled.div<{ $theme: DashboardStyleTokens }>`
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

const DeploymentItem = styled.div<{ $theme: DashboardStyleTokens }>`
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

const DeploymentIconWrapper = styled.div<{
  $status: "success" | "pending" | "failed";
  $theme: DashboardStyleTokens;
}>`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  flex-shrink: 0;
  background: ${(props) => {
    switch (props.$status) {
      case "success":
        return `${props.$theme.status.success}1A`;
      case "pending":
        return `${props.$theme.status.warning}1A`;
      case "failed":
        return `${props.$theme.status.error}1A`;
    }
  }};
  color: ${(props) => {
    switch (props.$status) {
      case "success":
        return props.$theme.status.success;
      case "pending":
        return props.$theme.status.warning;
      case "failed":
        return props.$theme.status.error;
    }
  }};
  transition: all 0.3s ease;
`;

const DeploymentContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const DeploymentTitle = styled.div<{ $theme: DashboardStyleTokens }>`
  font-size: 13px;
  font-weight: 500;
  color: ${(props) => props.$theme.text.primary};
  margin-bottom: 2px;
  transition: color 0.3s ease;
`;

const DeploymentMeta = styled.div<{ $theme: DashboardStyleTokens }>`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: ${(props) => props.$theme.text.secondary};
  transition: color 0.3s ease;
`;

const DeploymentVersion = styled.span<{ $theme: DashboardStyleTokens }>`
  padding: 2px 6px;
  background: ${(props) => props.$theme.accent}1A;
  border-radius: 3px;
  color: ${(props) => props.$theme.accent};
  font-weight: 500;
  transition: all 0.3s ease;
`;

interface Deployment {
  id: string;
  name: string;
  version: string;
  status: "success" | "pending" | "failed";
  time: string;
}

const mockDeployments: Deployment[] = [
  {
    id: "1",
    name: "my-ai-model",
    version: "v2.3.1",
    status: "success",
    time: "5분 전",
  },
  {
    id: "2",
    name: "rag-system",
    version: "v1.8.0",
    status: "pending",
    time: "15분 전",
  },
  {
    id: "3",
    name: "data-pipeline",
    version: "v3.1.2",
    status: "success",
    time: "1시간 전",
  },
  {
    id: "4",
    name: "test-environment",
    version: "v0.9.5",
    status: "failed",
    time: "2시간 전",
  },
  {
    id: "5",
    name: "recommendation-api",
    version: "v4.2.0",
    status: "success",
    time: "3시간 전",
  },
];

interface RecentDeploymentsProps {
  theme: DashboardStyleTokens;
}

export default function RecentDeployments({ theme }: RecentDeploymentsProps) {
  const getStatusIcon = (status: "success" | "pending" | "failed") => {
    switch (status) {
      case "success":
        return <CheckCircle size={16} />;
      case "pending":
        return <Clock size={16} />;
      case "failed":
        return <XCircle size={16} />;
    }
  };

  return (
    <WidgetContainer $theme={theme}>
      <WidgetHeader className="drag-handle">
        <IconWrapper $theme={theme}>
          <Rocket size={16} />
        </IconWrapper>
        <WidgetTitle $theme={theme}>최근 배포</WidgetTitle>
      </WidgetHeader>
      <DeploymentList $theme={theme}>
        {mockDeployments.map((deployment) => (
          <DeploymentItem key={deployment.id} $theme={theme}>
            <DeploymentIconWrapper $status={deployment.status} $theme={theme}>
              {getStatusIcon(deployment.status)}
            </DeploymentIconWrapper>
            <DeploymentContent>
              <DeploymentTitle $theme={theme}>{deployment.name}</DeploymentTitle>
              <DeploymentMeta $theme={theme}>
                <DeploymentVersion $theme={theme}>
                  {deployment.version}
                </DeploymentVersion>
                <span>•</span>
                <span>{deployment.time}</span>
              </DeploymentMeta>
            </DeploymentContent>
          </DeploymentItem>
        ))}
      </DeploymentList>
    </WidgetContainer>
  );
}
