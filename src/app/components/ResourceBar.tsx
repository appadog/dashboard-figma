import styled from "styled-components";
import {
  Cpu,
  HardDrive,
  Activity,
  Boxes,
  Network,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  MemoryStick,
} from "lucide-react";
import { useState } from "react";
import {
  getStatus,
  formatValue,
  STATUS_COLORS,
} from "@/app/utils/resourceUtils";

// ============ 트렌드 아이콘 헬퍼 함수 ============

export const getTrendIcon = (
  trend: "up" | "down" | "stable",
) => {
  switch (trend) {
    case "up":
      return TrendingUp;
    case "down":
      return TrendingDown;
    case "stable":
      return Minus;
  }
};

// 공통 유틸리티 함수도 export (하위 호환성)
export { getStatus, formatValue };

// ============ 기본 스타일 컴포넌트 ============

const Container = styled.div<{ $inline?: boolean }>`
  background-color: ${(props) =>
    props.$inline ? "transparent" : "#ffffff"};
  border-bottom: ${(props) =>
    props.$inline ? "none" : "1px solid #e5e7eb"};
  padding: ${(props) => (props.$inline ? "0" : "6px 32px")};
  display: flex;
  align-items: center;
  gap: ${(props) => (props.$inline ? "12px" : "16px")};
  overflow-x: auto;

  /* 스크롤바 숨기기 */
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const ResourceItem = styled.div<{
  $inline?: boolean;
  $status: "safe" | "warning" | "danger";
}>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: ${(props) =>
    props.$inline ? "4px 10px" : "5px 10px"};
  background-color: #f9fafb;
  border-radius: 6px;
  min-width: ${(props) => (props.$inline ? "120px" : "130px")};
  flex-shrink: 0;

  border: 1px solid
    ${(props) => {
      switch (props.$status) {
        case "safe":
          return "#6ee7b7";
        case "warning":
          return "#fcd34d";
        case "danger":
          return "#fca5a5";
        default:
          return "#e5e7eb";
      }
    }};
  border-radius: 6px;

  &:hover {
    border-color: ${(props) => {
      switch (props.$status) {
        case "safe":
          return "#10b981";
        case "warning":
          return "#f59e0b";
        case "danger":
          return "#ef4444";
        default:
          return "#9ca3af";
      }
    }};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }
`;

const IconBox = styled.div<{
  $status: "safe" | "warning" | "danger";
  $inline?: boolean;
}>`
  width: ${(props) => (props.$inline ? "24px" : "26px")};
  height: ${(props) => (props.$inline ? "24px" : "26px")};
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#a7f3d0";
      case "warning":
        return "#fde68a";
      case "danger":
        return "#fecaca";
      default:
        return "#e5e7eb";
    }
  }};
  color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#047857";
      case "warning":
        return "#b45309";
      case "danger":
        return "#b91c1c";
      default:
        return "#6b7280";
    }
  }};
  transition: all 0.3s;
`;

const ResourceInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const ResourceLabel = styled.div<{ $inline?: boolean }>`
  font-size: ${(props) => (props.$inline ? "9px" : "10px")};
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  font-weight: 600;
`;

const ResourceValue = styled.div<{ $inline?: boolean }>`
  display: flex;
  align-items: baseline;
  gap: 3px;

  .current {
    font-size: ${(props) => (props.$inline ? "12px" : "13px")};
    font-weight: 700;
    color: #111827;
    font-variant-numeric: tabular-nums;
  }

  .unit {
    font-size: ${(props) => (props.$inline ? "9px" : "10px")};
    font-weight: 500;
    color: #6b7280;
  }

  .threshold {
    font-size: ${(props) => (props.$inline ? "9px" : "10px")};
    color: #9ca3af;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 2px;
  background-color: #e5e7eb;
  border-radius: 1px;
  overflow: hidden;
  margin-top: 2px;
`;

const ProgressFill = styled.div<{
  $percentage: number;
  $status: "safe" | "warning" | "danger";
}>`
  height: 100%;
  width: ${(props) => props.$percentage}%;
  background-color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#10b981";
      case "warning":
        return "#f59e0b";
      case "danger":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  }};
  transition: width 0.3s ease;
  border-radius: 1px;
`;

// ============ Compact Pro Version Styles ============

const CompactProContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;

  /* 스크롤바 숨기기 */
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const CompactProItem = styled.div<{
  $status: "safe" | "warning" | "danger";
}>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 10px;
  background-color: #ffffff;
  border: 1px solid
    ${(props) => {
      switch (props.$status) {
        case "safe":
          return "#6ee7b7";
        case "warning":
          return "#fcd34d";
        case "danger":
          return "#fca5a5";
        default:
          return "#e5e7eb";
      }
    }};
  border-radius: 6px;
  min-width: 130px;
  flex-shrink: 0;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${(props) => {
      switch (props.$status) {
        case "safe":
          return "#10b981";
        case "warning":
          return "#f59e0b";
        case "danger":
          return "#ef4444";
        default:
          return "#9ca3af";
      }
    }};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }
`;

const CompactProIcon = styled.div<{
  $status: "safe" | "warning" | "danger";
}>`
  width: 26px;
  height: 26px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#a7f3d0";
      case "warning":
        return "#fde68a";
      case "danger":
        return "#fecaca";
      default:
        return "#e5e7eb";
    }
  }};
  color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#047857";
      case "warning":
        return "#b45309";
      case "danger":
        return "#b91c1c";
      default:
        return "#6b7280";
    }
  }};
`;

const CompactProInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const CompactProHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`;

const CompactProLabel = styled.div`
  font-size: 10px;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  font-weight: 600;
`;

const CompactProBadge = styled.div<{
  $status: "safe" | "warning" | "danger";
}>`
  font-size: 10px;
  font-weight: 700;
  color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#059669";
      case "warning":
        return "#d97706";
      case "danger":
        return "#dc2626";
      default:
        return "#6b7280";
    }
  }};
`;

const CompactProValue = styled.div`
  display: flex;
  align-items: baseline;
  gap: 3px;

  .current {
    font-size: 13px;
    font-weight: 700;
    color: #111827;
    font-variant-numeric: tabular-nums;
  }

  .unit {
    font-size: 10px;
    font-weight: 500;
    color: #6b7280;
  }

  .threshold {
    font-size: 10px;
    color: #9ca3af;
  }
`;

const CompactProProgress = styled.div`
  width: 100%;
  height: 2px;
  background-color: #e5e7eb;
  border-radius: 1px;
  overflow: hidden;
  margin-top: 2px;
`;

const CompactProProgressBar = styled.div<{
  $percentage: number;
  $status: "safe" | "warning" | "danger";
}>`
  height: 100%;
  width: ${(props) => props.$percentage}%;
  background-color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#10b981";
      case "warning":
        return "#f59e0b";
      case "danger":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  }};
  transition: width 0.3s ease;
  border-radius: 1px;
`;

// ============ Pro Version Styles ============

const ProContainer = styled.div`
  background-color: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 8px;
  padding: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
`;

const ProResourceCard = styled.div<{
  $status: "safe" | "warning" | "danger";
}>`
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border: 1px solid
    ${(props) => {
      switch (props.$status) {
        case "safe":
          return "#10b98133";
        case "warning":
          return "#f59e0b33";
        case "danger":
          return "#ef444433";
        default:
          return "#334155";
      }
    }};
  border-radius: 8px;
  padding: 12px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: ${(props) => {
      switch (props.$status) {
        case "safe":
          return "#10b981";
        case "warning":
          return "#f59e0b";
        case "danger":
          return "#ef4444";
        default:
          return "#475569";
      }
    }};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px
      ${(props) => {
        switch (props.$status) {
          case "safe":
            return "rgba(16, 185, 129, 0.2)";
          case "warning":
            return "rgba(245, 158, 11, 0.2)";
          case "danger":
            return "rgba(239, 68, 68, 0.2)";
          default:
            return "rgba(0, 0, 0, 0.2)";
        }
      }};
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: ${(props) => {
      switch (props.$status) {
        case "safe":
          return "linear-gradient(90deg, #10b981, #059669)";
        case "warning":
          return "linear-gradient(90deg, #f59e0b, #d97706)";
        case "danger":
          return "linear-gradient(90deg, #ef4444, #dc2626)";
        default:
          return "#334155";
      }
    }};
  }
`;

const ProHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
`;

const ProTitleArea = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ProIconBox = styled.div<{
  $status: "safe" | "warning" | "danger";
}>`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "rgba(16, 185, 129, 0.15)";
      case "warning":
        return "rgba(245, 158, 11, 0.15)";
      case "danger":
        return "rgba(239, 68, 68, 0.15)";
      default:
        return "rgba(100, 116, 139, 0.15)";
    }
  }};
  color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#10b981";
      case "warning":
        return "#f59e0b";
      case "danger":
        return "#ef4444";
      default:
        return "#64748b";
    }
  }};
`;

const ProLabel = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ProTrendBadge = styled.div<{
  $trend: "up" | "down" | "stable";
}>`
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 3px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  background: ${(props) => {
    switch (props.$trend) {
      case "up":
        return "rgba(239, 68, 68, 0.15)";
      case "down":
        return "rgba(16, 185, 129, 0.15)";
      case "stable":
        return "rgba(100, 116, 139, 0.15)";
    }
  }};
  color: ${(props) => {
    switch (props.$trend) {
      case "up":
        return "#ef4444";
      case "down":
        return "#10b981";
      case "stable":
        return "#94a3b8";
    }
  }};

  svg {
    width: 12px;
    height: 12px;
  }
`;

const ProMetrics = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 8px;
`;

const ProCurrentValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #f8fafc;
  line-height: 1;
  font-variant-numeric: tabular-nums;
`;

const ProUnit = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #cbd5e1;
`;

const ProThreshold = styled.div`
  font-size: 11px;
  color: #64748b;
  font-weight: 500;
`;

const ProProgressWrapper = styled.div`
  margin-top: 10px;
`;

const ProProgressTrack = styled.div`
  width: 100%;
  height: 6px;
  background: rgba(30, 41, 59, 0.8);
  border-radius: 3px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);
`;

const ProProgressBar = styled.div<{
  $percentage: number;
  $status: "safe" | "warning" | "danger";
}>`
  height: 100%;
  width: ${(props) => props.$percentage}%;
  background: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "linear-gradient(90deg, #10b981, #059669)";
      case "warning":
        return "linear-gradient(90deg, #f59e0b, #d97706)";
      case "danger":
        return "linear-gradient(90deg, #ef4444, #dc2626)";
      default:
        return "#64748b";
    }
  }};
  transition: width 0.5s ease;
  position: relative;
  box-shadow: 0 0 8px
    ${(props) => {
      switch (props.$status) {
        case "safe":
          return "rgba(16, 185, 129, 0.5)";
        case "warning":
          return "rgba(245, 158, 11, 0.5)";
        case "danger":
          return "rgba(239, 68, 68, 0.5)";
        default:
          return "transparent";
      }
    }};

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.2) 0%,
      transparent 100%
    );
  }
`;

const ProStatsRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #1e293b;
`;

const ProStat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const ProStatLabel = styled.div`
  font-size: 9px;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`;

const ProStatValue = styled.div<{ $color?: string }>`
  font-size: 12px;
  font-weight: 600;
  color: ${(props) => props.$color || "#cbd5e1"};
  font-variant-numeric: tabular-nums;
`;

const ProSparkline = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 30px;
  opacity: 0.15;
  pointer-events: none;
`;

const ProAlertBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.2);
  border: 1.5px solid #ef4444;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  svg {
    width: 11px;
    height: 11px;
    color: #ef4444;
  }
`;

interface ResourceData {
  currentValue: number;
  threshold: number;
  percentage: number;
  unit?: string;
}

interface ResourceBarProps {
  resources: {
    cpu?: ResourceData;
    gpu?: ResourceData;
    memory?: ResourceData;
    disk?: ResourceData;
    traffic?: ResourceData;
    pod?: ResourceData;
  };
  inline?: boolean; // TopBar 안에 통합할지 여부
  variant?: "default" | "pro"; // 디자인 변형
}

interface ProResourceData extends ResourceData {
  trend?: "up" | "down" | "stable";
  trendValue?: number; // % 변화량
  avgValue?: number;
  peakValue?: number;
}

interface ProResourceBarProps {
  resources: {
    cpu?: ProResourceData;
    gpu?: ProResourceData;
    memory?: ProResourceData;
    disk?: ProResourceData;
    traffic?: ProResourceData;
    pod?: ProResourceData;
  };
}

export function ResourceBarPro({
  resources,
}: ProResourceBarProps) {
  const resourceConfig = [
    {
      key: "cpu",
      icon: Cpu,
      label: "CPU Usage",
      data: resources.cpu,
      defaultUnit: "%",
    },
    {
      key: "gpu",
      icon: Activity,
      label: "GPU Utilization",
      data: resources.gpu,
      defaultUnit: "%",
    },
    {
      key: "memory",
      icon: MemoryStick,
      label: "Memory Usage",
      data: resources.memory,
      defaultUnit: "%",
    },
    {
      key: "pod",
      icon: Boxes,
      label: "Pod Count",
      data: resources.pod,
      defaultUnit: "",
    },
  ];

  return (
    <ProContainer>
      {resourceConfig.map((resource) => {
        if (!resource.data) return null;

        const {
          currentValue,
          threshold,
          percentage,
          unit,
          trend,
          trendValue,
          avgValue,
          peakValue,
        } = resource.data;
        const status = getStatus(percentage);
        const displayUnit = unit || resource.defaultUnit;
        const Icon = resource.icon;
        const TrendIcon = trend ? getTrendIcon(trend) : null;

        return (
          <ProResourceCard key={resource.key} $status={status}>
            {status === "danger" && (
              <ProAlertBadge>
                <AlertTriangle />
              </ProAlertBadge>
            )}

            <ProHeader>
              <ProTitleArea>
                <ProIconBox $status={status}>
                  <Icon size={18} />
                </ProIconBox>
                <ProLabel>{resource.label}</ProLabel>
              </ProTitleArea>
              {trend && TrendIcon && (
                <ProTrendBadge $trend={trend}>
                  <TrendIcon />
                  {trendValue !== undefined &&
                    `${trendValue > 0 ? "+" : ""}${trendValue.toFixed(1)}%`}
                </ProTrendBadge>
              )}
            </ProHeader>

            <ProMetrics>
              <ProCurrentValue>
                {formatValue(currentValue, displayUnit)}
                <ProUnit>{displayUnit}</ProUnit>
              </ProCurrentValue>
              <ProThreshold>
                / {formatValue(threshold, displayUnit)}
                {displayUnit}
              </ProThreshold>
            </ProMetrics>

            <ProProgressWrapper>
              <ProProgressTrack>
                <ProProgressBar
                  $percentage={percentage}
                  $status={status}
                />
              </ProProgressTrack>
            </ProProgressWrapper>

            <ProStatsRow>
              <ProStat>
                <ProStatLabel>Usage</ProStatLabel>
                <ProStatValue
                  $color={
                    status === "danger"
                      ? "#ef4444"
                      : status === "warning"
                        ? "#f59e0b"
                        : "#10b981"
                  }
                >
                  {percentage.toFixed(1)}%
                </ProStatValue>
              </ProStat>
              {avgValue !== undefined && (
                <ProStat>
                  <ProStatLabel>Avg</ProStatLabel>
                  <ProStatValue>
                    {formatValue(avgValue, displayUnit)}
                    {displayUnit}
                  </ProStatValue>
                </ProStat>
              )}
              {peakValue !== undefined && (
                <ProStat>
                  <ProStatLabel>Peak</ProStatLabel>
                  <ProStatValue>
                    {formatValue(peakValue, displayUnit)}
                    {displayUnit}
                  </ProStatValue>
                </ProStat>
              )}
            </ProStatsRow>
          </ProResourceCard>
        );
      })}
    </ProContainer>
  );
}

// Compact Pro 버전 컴포넌트
export function ResourceBarCompactPro({
  resources,
}: ResourceBarProps) {
  const resourceConfig = [
    {
      key: "cpu",
      icon: Cpu,
      label: "CPU",
      data: resources.cpu,
      defaultUnit: "%",
    },
    {
      key: "memory",
      icon: MemoryStick,
      label: "Memory",
      data: resources.memory,
      defaultUnit: "MB",
    },
    {
      key: "gpu",
      icon: Activity,
      label: "GPU",
      data: resources.gpu,
      defaultUnit: "%",
    },

    {
      key: "pod",
      icon: Boxes,
      label: "Pods",
      data: resources.pod,
      defaultUnit: "",
    },
  ];

  return (
    <CompactProContainer>
      {resourceConfig.map((resource) => {
        if (!resource.data) return null;

        const { currentValue, threshold, percentage, unit } =
          resource.data;
        const status = getStatus(percentage);
        const displayUnit = unit || resource.defaultUnit;
        const Icon = resource.icon;

        return (
          <CompactProItem key={resource.key} $status={status}>
            <CompactProIcon $status={status}>
              <Icon size={16} />
            </CompactProIcon>

            <CompactProInfo>
              <CompactProHeader>
                <CompactProLabel>
                  {resource.label}
                </CompactProLabel>
                <CompactProBadge $status={status}>
                  {percentage.toFixed(0)}%
                </CompactProBadge>
              </CompactProHeader>

              <CompactProValue>
                <span className="current">
                  {formatValue(currentValue, displayUnit)}
                </span>
                <span className="unit">{displayUnit}</span>
                <span className="threshold">
                  / {formatValue(threshold, displayUnit)}
                </span>
              </CompactProValue>

              <CompactProProgress>
                <CompactProProgressBar
                  $percentage={percentage}
                  $status={status}
                />
              </CompactProProgress>
            </CompactProInfo>
          </CompactProItem>
        );
      })}
    </CompactProContainer>
  );
}

export default function ResourceBar({
  resources,
  inline = false,
  variant = "default",
}: ResourceBarProps) {
  const resourceConfig = [
    {
      key: "cpu",
      icon: Cpu,
      label: "CPU",
      data: resources.cpu,
      defaultUnit: "%",
      showThreshold: true,
    },
    {
      key: "memory",
      icon: MemoryStick,
      label: "Memory",
      data: resources.memory,
      defaultUnit: "MB",
      showThreshold: true,
    },
    {
      key: "gpu",
      icon: Activity,
      label: "GPU",
      data: resources.gpu,
      defaultUnit: "",
      showThreshold: false, // GPU는 단순 개수만 표시
    },

    {
      key: "pod",
      icon: Boxes,
      label: "Pods",
      data: resources.pod,
      defaultUnit: "",
      showThreshold: false, // Pods는 단순 개수만 표시
    },
  ];

  return (
    <Container $inline={inline}>
      {resourceConfig.map((resource) => {
        if (!resource.data) return null;

        const { currentValue, threshold, percentage, unit } =
          resource.data;
        // GPU와 Pods는 단순 개수만 표시하므로 항상 safe 상태
        const status = resource.showThreshold
          ? getStatus(percentage)
          : "safe";
        const displayUnit = unit || resource.defaultUnit;
        const Icon = resource.icon;

        return (
          <ResourceItem
            key={resource.key}
            $inline={inline}
            $status={status}
          >
            <IconBox $status={status} $inline={inline}>
              <Icon size={inline ? 14 : 16} />
            </IconBox>
            <ResourceInfo>
              <ResourceLabel $inline={inline}>
                {resource.label}
              </ResourceLabel>
              <ResourceValue $inline={inline}>
                <span className="current">
                  {formatValue(currentValue, displayUnit)}
                  {displayUnit}
                </span>
                {resource.showThreshold && (
                  <span className="threshold">
                    / {formatValue(threshold, displayUnit)}
                    {displayUnit}
                  </span>
                )}
              </ResourceValue>
              {resource.showThreshold && (
                <ProgressBar>
                  <ProgressFill
                    $percentage={percentage}
                    $status={status}
                  />
                </ProgressBar>
              )}
            </ResourceInfo>
          </ResourceItem>
        );
      })}
    </Container>
  );
}