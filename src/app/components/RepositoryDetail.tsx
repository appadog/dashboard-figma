import styled from "styled-components";
import { useState, useEffect, useRef } from "react";
import ExpandableTable from "./common/ExpandableTable";
import CustomTable from "./common/CustomTable";
import CustomTableTwo from "./common/CustomTableTwo";
import type { ColDef } from "./common/CustomTableTwo";
import ResourceSettingModal from "./common/ResourceSettingModal";
import { NodeData } from "./common/ResourceSetting";
import {
  ArrowLeft,
  GitBranch,
  Upload,
  Clock,
  FileCode,
  Package,
  Settings,
  RotateCcw,
  RefreshCw,
  AlignVerticalJustifyStart,
  Eye,
  EyeOff,
  Terminal,
  Info,
} from "lucide-react";
import { Button } from "./common/Button";
import ResourceBar, {
  ResourceBarPro,
  ResourceBarCompactPro,
} from "./ResourceBar";
import MonitoringGrid, {
  MonitoringGridHandle,
} from "./MonitoringGrid";
import {
  ControlsWrapper,
  IconButton,
  ChartControlsPanel,
  PanelHeader,
  ChartToggleButton,
} from "./MonitoringGrid";
import { nodeColors } from "./MultiLineMonitoringChart";
import FlowComponent from "./FlowComponent";
import DataLineageGraph from "./DataLineageGraph";
import LogModal from "./log/LogModal";
import { Txt } from "./typography/Text";
import { colors } from "../styles/theme";
import Loading from "./common/Loading";
import NodeInfo from "./NodeInfo";
import { sampleFlowNodes, sampleFlowEdges } from "../data/sampleFlowData";
import { RAW_ENTRIES } from "../data/tableData";
import type { TableColumnsType } from "antd";

// ─────────────────────────────────────────────
// Table Info 탭용 mock data & columns
// ─────────────────────────────────────────────
interface TableInfoRow {
  key: string;
  no: string;
  charCount: number;
  preview: string;
  fullContent: string;
  collectedDate: string;
  collectedTime: string;
}

function makeTableDate(offset: number): [string, string] {
  const base = new Date(2025, 0, 1);
  base.setDate(base.getDate() + offset);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, "0");
  const d = String(base.getDate()).padStart(2, "0");
  const h = String((offset * 7) % 24).padStart(2, "0");
  const min = String((offset * 13) % 60).padStart(2, "0");
  return [`${y}.${m}.${d}`, `${h}:${min}`];
}

const TABLE_INFO_DATA: TableInfoRow[] = Array.from({ length: 100 }, (_, i) => {
  const entry = RAW_ENTRIES[i % RAW_ENTRIES.length];
  const [date, time] = makeTableDate(i);
  return {
    key: String(i + 1),
    no: `# ${i + 1}`,
    charCount: entry.charCount + Math.floor(i / RAW_ENTRIES.length) * 12,
    preview: entry.preview,
    fullContent: entry.fullContent,
    collectedDate: date,
    collectedTime: time,
  };
});

// ─────────────────────────────────────────────
// Two Table Info 탭용 ColDef (CustomTableTwo)
// ─────────────────────────────────────────────
const TWO_TABLE_COLUMNS: ColDef<TableInfoRow>[] = [
  {
    key: "no",
    title: "No",
    dataIndex: "no",
    width: 80,
    align: "center",
  },
  {
    key: "charCount",
    title: "문자 수",
    dataIndex: "charCount",
    width: 100,
    align: "center",
  },
  {
    key: "preview",
    title: "내용 미리보기",
    dataIndex: "preview",
    align: "left",
  },
  {
    key: "collectedDate",
    title: "수집일",
    width: 190,
    align: "center",
    render: (_: any, record: TableInfoRow) => (
      <span style={{ display: "inline-flex", gap: 8, whiteSpace: "nowrap" }}>
        <span>{record.collectedDate}</span>
        <span style={{ color: "#8c8c8c" }}>{record.collectedTime}</span>
      </span>
    ),
  },
];

const TABLE_INFO_COLUMNS: TableColumnsType<TableInfoRow> = [
  {
    title: "No",
    dataIndex: "no",
    key: "no",
    width: 80,
    align: "center",
  },
  {
    title: "문자 수",
    dataIndex: "charCount",
    key: "charCount",
    width: 90,
    align: "center",
  },
  {
    title: "내용 미리보기",
    dataIndex: "preview",
    key: "preview",
    ellipsis: true,
    align: "left",
    render: (text: string) => (
      <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "left" }}>
        {text}
      </div>
    ),
  },
  {
    title: "수집일",
    key: "collectedDate",
    width: 180,
    align: "center",
    render: (_: any, record: TableInfoRow) => (
      <span style={{ display: "flex", gap: 8, justifyContent: "center", whiteSpace: "nowrap" }}>
        <span>{record.collectedDate}</span>
        <span>{record.collectedTime}</span>
      </span>
    ),
  },
];

const Container = styled.div`
  min-width: 1000px;
  height: 100%;
  background-color: ${colors.background.light};
  display: flex;
  flex-direction: column;
  position: relative;
`;

const TopBar = styled.div`
  background-color: ${colors.background.white};
  border-bottom: 1px solid ${colors.border.light};
  padding: 12px 32px;
  display: flex;
  align-items: center;

  gap: 16px;
`;

const TopBarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
`;

const ProjectInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  flex-shrink: 1;

  .back-button {
    width: 36px;
    height: 36px;
    background-color: ${colors.background.hover};
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${colors.text.secondary};
    cursor: pointer;
    transition: all 0.2s;
    flex-shrink: 0;

    &:hover {
      background-color: ${colors.border.light};
      color: ${colors.text.primary};
    }
  }

  .icon-box {
    width: 36px;
    height: 36px;
    background-color: ${colors.status.git.bg};
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${colors.status.git.text};
    flex-shrink: 0;
  }

  .project-name {
    color: ${colors.text.primary};
    font-size: 15px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const TopBarActions = styled.div`
  display: flex;
  gap: 12px;
  flex-shrink: 0;
`;

const ResourceBarWrapper = styled.div`
  display: flex;
  min-width: 0;
  flex-shrink: 1;
  overflow: hidden;
`;

const ContentWrapper = styled.div`
  flex: 1;
  overflow-y: hidden;
  padding: 24px 32px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
  height: 100%;
`;

const Card = styled.div`
  background-color: ${colors.background.white};
  border: 1px solid ${colors.border.light};
  border-radius: 12px;
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const CardHeader = styled.div`
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const TabList = styled.div`
  display: flex;
  gap: 8px;
  border-bottom: 2px solid ${colors.background.hover};
`;

const Tab = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 500;
  color: ${(props) =>
    props.$active ? colors.primary[50] : colors.text.secondary};
  cursor: pointer;
  position: relative;
  transition: all 0.2s;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    color: ${(props) =>
      props.$active ? colors.primary[50] : colors.text.primary};
  }

  ${(props) =>
    props.$active &&
    `
    border-bottom-color: ${colors.primary[50]};
  `}
`;

const CardContent = styled.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  height: 100%;
  position: relative;

  /* 스크롤바 스타일링 */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: ${colors.background.hover};
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.border.default};
    border-radius: 3px;

    &:hover {
      background: ${colors.gray[40]};
    }
  }
`;

const CardTitle = styled.h3`
  margin: 0 0 16px 0;
  color: #111827;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;

  svg {
    color: #2563eb;
  }
`;

const InfoGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  padding-bottom: 12px;
  border-bottom: 1px solid ${colors.background.hover};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .label {
    color: ${colors.text.secondary};
    font-size: 13px;
    font-weight: 500;
  }

  .value {
    color: ${colors.text.primary};
    font-size: 13px;
    text-align: right;
    max-width: 60%;
    word-break: break-all;
  }
`;

const Badge = styled.span<{
  type?: "success" | "warning" | "info" | "primary";
}>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  background-color: ${(props) => {
    switch (props.type) {
      case "success":
        return colors.green[10];
      case "warning":
        return colors.orange[10];
      case "info":
        return colors.blue[10];
      case "primary":
        return colors.purple[10];
      default:
        return colors.background.hover;
    }
  }};
  color: ${(props) => {
    switch (props.type) {
      case "success":
        return colors.green[70];
      case "warning":
        return colors.orange[70];
      case "info":
        return colors.blue[70];
      case "primary":
        return colors.purple[70];
      default:
        return colors.text.primary;
    }
  }};
`;

const VersionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 480px;
  overflow-y: auto;
  padding-right: 8px;

  /* 스크롤바 스타일링 */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: ${colors.background.hover};
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.border.default};
    border-radius: 3px;

    &:hover {
      background: ${colors.gray[40]};
    }
  }
`;

const VersionItem = styled.div<{ selected?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background-color: ${(props) =>
    props.selected ? colors.blue[5] : colors.background.light};
  border: 1px solid
    ${(props) =>
      props.selected ? colors.blue[50] : colors.border.light};
  border-radius: 8px;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    background-color: ${(props) =>
      props.selected
        ? colors.blue[5]
        : colors.background.hover};
    border-color: ${(props) =>
      props.selected ? colors.blue[50] : colors.border.default};
  }

  .version-info {
    display: flex;
    align-items: center;
    gap: 12px;

    .icon {
      width: 32px;
      height: 32px;
      background-color: ${colors.blue[50]};
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${colors.text.white};
    }

    .details {
      .version-number {
        color: ${colors.text.primary};
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 2px;
      }

      .version-date {
        color: ${colors.text.secondary};
        font-size: 12px;
      }
    }
  }

  .version-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

const FullWidthCard = styled(Card)`
  grid-column: 1 / -1;

  & + & {
    margin-top: 24px;
  }
`;

const FileTree = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 300px;
  overflow-y: auto;
`;

const FileItem = styled.div<{ $indent?: number }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  padding-left: ${(props) => 12 + (props.$indent || 0) * 20}px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${colors.background.light};
  }

  svg {
    color: ${colors.text.secondary};
    flex-shrink: 0;
  }

  .file-name {
    color: ${colors.text.primary};
    font-size: 13px;
  }

  .file-size {
    margin-left: auto;
    color: ${colors.gray[40]};
    font-size: 12px;
  }
`;

const ModuleItem = styled(VersionItem)`
  cursor: default;

  &:hover {
    background-color: ${colors.background.light};
    border-color: ${colors.border.light};
  }
`;

const RequirementsContainer = styled.div`
  background-color: ${colors.background.light};
  border: 1px solid ${colors.border.light};
  border-radius: 8px;
  padding: 16px;
  font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
  font-size: 13px;
  line-height: 1.8;
  color: ${colors.text.primary};
  max-height: 480px;
  overflow-y: auto;

  /* 스크롤바 스타일링 */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: ${colors.background.hover};
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.border.default};
    border-radius: 3px;

    &:hover {
      background: ${colors.gray[40]};
    }
  }
`;

const RequirementLine = styled.div`
  display: flex;
  gap: 0;

  .package-name {
    color: ${colors.blue[60]};
    font-weight: 500;
  }

  .operator {
    color: ${colors.text.primary};
  }

  .version {
    color: ${colors.green[60]};
    font-weight: 500;
  }
`;

interface Repository {
  name: string;
  description: string;
  source: "git" | "zip" | "direct";
  lastUpdated: string;
  sts_cd?: "running" | "stopped"; // 상태 코드 추가
  services?: Array<{
    serv_tgt_id: string;
    serv_dtl_id: string;
    serv_tgt_nm: string;
    serv_tgt_role: string;
    primary_yn: string;
    dpl_svc_ns: string;
    dpl_svc_id: string;
    dpl_svc_nm: string;
    gpu_type: string | null;
    serv_type: string;
    serv_engine_type: string;
    create_usr_id: string;
    create_dt: string;
    update_usr_id: string | null;
    update_dt: string;
    resource: {
      serv_tgt_id: string;
      serv_resource_ctgr_cd: string;
      cpu_val: string;
      cpu_max: string;
      mem_val: string;
      mem_max: string;
      gpu_val: string;
      gpu_max: string;
      disk_val: string | null;
      disk_max: string | null;
      traffic_val: string | null;
      traffic_max: string | null;
      pod_val: string;
      create_usr_id: string;
      create_dt: string;
      update_usr_id: string | null;
      update_dt: string | null;
    };
  }>;
}

interface RepositoryDetailProps {
  repository: Repository;
  onBack: () => void;
  onEdit?: (data: any) => void;
  onDelete?: () => void;
}

interface GitVersionData {
  version: string;
  date: string;
  description: string;
  branch: string;
  commit: string;
  commitMessage: string;
  scope: string;
  modules: Array<{ name: string; type: string }>;
  isLatest: boolean;
}

interface ZipVersionData {
  version: string;
  date: string;
  description: string;
  fileName: string;
  fileSize: string;
  uploadDate: string;
  modules: Array<{ name: string; type: string }>;
  fileStructure: Array<{
    name: string;
    size?: string;
    indent: number;
    isFolder: boolean;
  }>;
  isLatest: boolean;
}

const gitVersionsData: GitVersionData[] = [
  {
    version: "v1.4.2",
    date: "5 hours ago",
    description:
      "Added new authentication module with OAuth2 support",
    branch: "main",
    commit: "abc123d",
    commitMessage: "Fix authentication bug",
    scope: "/auth",
    modules: [
      { name: "auth.router", type: "File Path" },
      { name: "UserLoginSchema", type: "Class Name" },
    ],
    isLatest: true,
  },
  {
    version: "v1.4.1",
    date: "2 days ago",
    description:
      "Updated user profile management functionality",
    branch: "main",
    commit: "def456e",
    commitMessage: "Add user profile endpoints",
    scope: "/users",
    modules: [
      { name: "users.controller", type: "File Path" },
      { name: "UserProfileSchema", type: "Class Name" },
    ],
    isLatest: false,
  },
  {
    version: "v1.4.0",
    date: "1 week ago",
    description: "Initial release with core features",
    branch: "develop",
    commit: "ghi789f",
    commitMessage: "Initial commit for v1.4",
    scope: "/",
    modules: [
      { name: "core.module", type: "File Path" },
      { name: "AppConfig", type: "Class Name" },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.8",
    date: "2 weeks ago",
    description:
      "Performance optimization and database query improvements",
    branch: "main",
    commit: "jkl012g",
    commitMessage: "Optimize database queries",
    scope: "/database",
    modules: [
      { name: "db.connection", type: "File Path" },
      { name: "QueryBuilder", type: "Class Name" },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.7",
    date: "3 weeks ago",
    description: "Added payment integration with Stripe",
    branch: "feature/payment",
    commit: "mno345h",
    commitMessage: "Integrate Stripe payment gateway",
    scope: "/payment",
    modules: [
      { name: "payment.service", type: "File Path" },
      { name: "PaymentController", type: "Class Name" },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.6",
    date: "1 month ago",
    description: "Implemented real-time notification system",
    branch: "main",
    commit: "pqr678i",
    commitMessage: "Add WebSocket notifications",
    scope: "/notifications",
    modules: [
      { name: "notification.gateway", type: "File Path" },
      { name: "NotificationService", type: "Class Name" },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.5",
    date: "1 month ago",
    description:
      "Enhanced security with two-factor authentication",
    branch: "security/2fa",
    commit: "stu901j",
    commitMessage: "Implement 2FA verification",
    scope: "/auth/2fa",
    modules: [
      { name: "twoFactor.service", type: "File Path" },
      { name: "TwoFactorAuth", type: "Class Name" },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.4",
    date: "2 months ago",
    description: "Added file upload and storage management",
    branch: "main",
    commit: "vwx234k",
    commitMessage: "Add S3 file storage",
    scope: "/storage",
    modules: [
      { name: "storage.service", type: "File Path" },
      { name: "S3Adapter", type: "Class Name" },
    ],
    isLatest: false,
  },
];

// Repository별 버전 데이터 매핑
const repositoryVersionsMap: Record<string, GitVersionData[]> =
  {
    "backend-api-v2": [
      {
        version: "v1.4.2",
        date: "2 hours ago",
        description:
          "Added new authentication module with OAuth2 support",
        branch: "main",
        commit: "abc123d",
        commitMessage: "Fix authentication bug",
        scope: "/auth",
        modules: [
          { name: "auth.router", type: "File Path" },
          { name: "UserLoginSchema", type: "Class Name" },
        ],
        isLatest: true,
      },
      {
        version: "v1.4.1",
        date: "1 day ago",
        description: "Updated API endpoints",
        branch: "main",
        commit: "def456e",
        commitMessage: "Refactor API structure",
        scope: "/api",
        modules: [
          { name: "api.controller", type: "File Path" },
          { name: "ApiResponse", type: "Class Name" },
        ],
        isLatest: false,
      },
      {
        version: "v1.4.0",
        date: "3 days ago",
        description: "Major version release",
        branch: "main",
        commit: "ghi789f",
        commitMessage: "Release v1.4.0",
        scope: "/",
        modules: [
          { name: "core.module", type: "File Path" },
          { name: "AppConfig", type: "Class Name" },
        ],
        isLatest: false,
      },
    ],
    "frontend-react": [
      {
        version: "v2.1.0",
        date: "5 hours ago",
        description:
          "Updated UI components with new design system",
        branch: "main",
        commit: "xyz789a",
        commitMessage: "Implement new design tokens",
        scope: "/components",
        modules: [
          { name: "Button.tsx", type: "File Path" },
          { name: "ButtonProps", type: "Class Name" },
        ],
        isLatest: true,
      },
      {
        version: "v2.0.5",
        date: "2 days ago",
        description: "Fixed responsive layout issues",
        branch: "main",
        commit: "uvw456b",
        commitMessage: "Fix mobile layout",
        scope: "/layouts",
        modules: [
          { name: "Layout.tsx", type: "File Path" },
          { name: "LayoutConfig", type: "Class Name" },
        ],
        isLatest: false,
      },
      {
        version: "v2.0.0",
        date: "1 week ago",
        description: "Major refactor to Next.js 14",
        branch: "main",
        commit: "rst123c",
        commitMessage: "Migrate to Next.js 14",
        scope: "/",
        modules: [
          { name: "app.tsx", type: "File Path" },
          { name: "AppConfig", type: "Class Name" },
        ],
        isLatest: false,
      },
    ],
    "mobile-app-ios": [
      {
        version: "v1.8.5",
        date: "3 hours ago",
        description: "Performance improvements and bug fixes",
        branch: "main",
        commit: "mob123x",
        commitMessage: "Optimize rendering",
        scope: "/views",
        modules: [
          { name: "MainView.swift", type: "File Path" },
          { name: "ViewController", type: "Class Name" },
        ],
        isLatest: true,
      },
      {
        version: "v1.8.4",
        date: "1 day ago",
        description: "Added dark mode support",
        branch: "feature/dark-mode",
        commit: "mob456y",
        commitMessage: "Implement dark mode",
        scope: "/themes",
        modules: [
          { name: "ThemeManager.swift", type: "File Path" },
          { name: "Theme", type: "Class Name" },
        ],
        isLatest: false,
      },
    ],
    "analytics-service": [
      {
        version: "v1.5.3",
        date: "6 hours ago",
        description: "Real-time analytics dashboard updates",
        branch: "main",
        commit: "ana789z",
        commitMessage: "Update analytics engine",
        scope: "/analytics",
        modules: [
          { name: "analytics.service", type: "File Path" },
          { name: "AnalyticsEngine", type: "Class Name" },
        ],
        isLatest: true,
      },
      {
        version: "v1.5.2",
        date: "2 days ago",
        description: "Added custom metrics support",
        branch: "main",
        commit: "ana012w",
        commitMessage: "Support custom metrics",
        scope: "/metrics",
        modules: [
          { name: "metrics.controller", type: "File Path" },
          { name: "MetricsCollector", type: "Class Name" },
        ],
        isLatest: false,
      },
    ],
    "payment-gateway": [
      {
        version: "v2.0.1",
        date: "12 hours ago",
        description: "Stripe integration improvements",
        branch: "main",
        commit: "pay345v",
        commitMessage: "Update Stripe SDK",
        scope: "/payment",
        modules: [
          { name: "payment.service", type: "File Path" },
          { name: "PaymentProcessor", type: "Class Name" },
        ],
        isLatest: true,
      },
      {
        version: "v2.0.0",
        date: "1 week ago",
        description:
          "Major refactor with multi-provider support",
        branch: "main",
        commit: "pay678u",
        commitMessage: "Add PayPal support",
        scope: "/",
        modules: [
          { name: "gateway.module", type: "File Path" },
          { name: "GatewayConfig", type: "Class Name" },
        ],
        isLatest: false,
      },
    ],
    "auth-microservice": [
      {
        version: "v3.1.2",
        date: "8 hours ago",
        description: "OAuth2 and JWT improvements",
        branch: "main",
        commit: "auth901t",
        commitMessage: "Enhance token security",
        scope: "/auth",
        modules: [
          { name: "auth.service", type: "File Path" },
          { name: "TokenManager", type: "Class Name" },
        ],
        isLatest: true,
      },
      {
        version: "v3.1.1",
        date: "2 days ago",
        description: "Session management updates",
        branch: "main",
        commit: "auth234s",
        commitMessage: "Improve session handling",
        scope: "/session",
        modules: [
          { name: "session.service", type: "File Path" },
          { name: "SessionStore", type: "Class Name" },
        ],
        isLatest: false,
      },
    ],
    "internal-tools-script": [
      {
        version: "v3.2.1",
        date: "1 week ago",
        description: "Automation script updates",
        branch: "main",
        commit: "tool567r",
        commitMessage: "Add new automation tasks",
        scope: "/scripts",
        modules: [
          { name: "automation.py", type: "File Path" },
          { name: "TaskRunner", type: "Class Name" },
        ],
        isLatest: true,
      },
      {
        version: "v3.2.0",
        date: "2 weeks ago",
        description: "Python 3.11 compatibility",
        branch: "main",
        commit: "tool890q",
        commitMessage: "Upgrade to Python 3.11",
        scope: "/",
        modules: [
          { name: "main.py", type: "File Path" },
          { name: "Config", type: "Class Name" },
        ],
        isLatest: false,
      },
    ],
  };

const zipVersionsData: ZipVersionData[] = [
  {
    version: "v1.4.2",
    date: "5 hours ago",
    description:
      "Added new authentication module with OAuth2 support",
    fileName: "auth-service-v1.4.2.zip",
    fileSize: "24.5 MB",
    uploadDate: "Dec 15, 2024 10:30 AM",
    modules: [
      { name: "auth.router", type: "File Path" },
      { name: "UserLoginSchema", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      {
        name: "main.py",
        size: "2.4 KB",
        indent: 1,
        isFolder: false,
      },
      {
        name: "config.py",
        size: "1.1 KB",
        indent: 1,
        isFolder: false,
      },
      { name: "auth/", indent: 1, isFolder: true },
      {
        name: "router.py",
        size: "3.2 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "schemas.py",
        size: "1.8 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "requirements.txt",
        size: "512 B",
        indent: 0,
        isFolder: false,
      },
      {
        name: "README.md",
        size: "3.5 KB",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: true,
  },
  {
    version: "v1.4.1",
    date: "2 days ago",
    description:
      "Updated user profile management functionality",
    fileName: "user-service-v1.4.1.zip",
    fileSize: "18.2 MB",
    uploadDate: "Dec 13, 2024 14:20 PM",
    modules: [
      { name: "users.controller", type: "File Path" },
      { name: "UserProfileSchema", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      {
        name: "app.py",
        size: "3.1 KB",
        indent: 1,
        isFolder: false,
      },
      { name: "users/", indent: 1, isFolder: true },
      {
        name: "controller.py",
        size: "4.5 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "models.py",
        size: "2.7 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "requirements.txt",
        size: "623 B",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: false,
  },
  {
    version: "v1.4.0",
    date: "1 week ago",
    description: "Initial release with core features",
    fileName: "core-service-v1.4.0.zip",
    fileSize: "15.8 MB",
    uploadDate: "Dec 8, 2024 09:15 AM",
    modules: [
      { name: "core.module", type: "File Path" },
      { name: "AppConfig", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      {
        name: "main.py",
        size: "1.9 KB",
        indent: 1,
        isFolder: false,
      },
      { name: "core/", indent: 1, isFolder: true },
      {
        name: "config.py",
        size: "2.1 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "README.md",
        size: "2.8 KB",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.8",
    date: "2 weeks ago",
    description:
      "Performance optimization and database query improvements",
    fileName: "database-opt-v1.3.8.zip",
    fileSize: "21.3 MB",
    uploadDate: "Dec 1, 2024 16:45 PM",
    modules: [
      { name: "db.connection", type: "File Path" },
      { name: "QueryBuilder", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      { name: "database/", indent: 1, isFolder: true },
      {
        name: "connection.py",
        size: "5.2 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "pool.py",
        size: "3.7 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "query_builder.py",
        size: "6.1 KB",
        indent: 2,
        isFolder: false,
      },
      { name: "tests/", indent: 1, isFolder: true },
      {
        name: "test_db.py",
        size: "4.3 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "requirements.txt",
        size: "748 B",
        indent: 0,
        isFolder: false,
      },
      {
        name: "setup.py",
        size: "1.2 KB",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.7",
    date: "3 weeks ago",
    description: "Added payment integration with Stripe",
    fileName: "payment-integration-v1.3.7.zip",
    fileSize: "28.7 MB",
    uploadDate: "Nov 24, 2024 11:20 AM",
    modules: [
      { name: "payment.service", type: "File Path" },
      { name: "PaymentController", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      { name: "payment/", indent: 1, isFolder: true },
      {
        name: "service.py",
        size: "7.5 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "controller.py",
        size: "5.9 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "stripe_config.py",
        size: "2.3 KB",
        indent: 2,
        isFolder: false,
      },
      { name: "models/", indent: 2, isFolder: true },
      {
        name: "invoice.py",
        size: "3.1 KB",
        indent: 3,
        isFolder: false,
      },
      {
        name: "transaction.py",
        size: "2.8 KB",
        indent: 3,
        isFolder: false,
      },
      { name: "static/", indent: 1, isFolder: true },
      {
        name: "checkout.html",
        size: "4.2 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "requirements.txt",
        size: "892 B",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.6",
    date: "1 month ago",
    description: "Implemented real-time notification system",
    fileName: "notifications-v1.3.6.zip",
    fileSize: "19.4 MB",
    uploadDate: "Nov 15, 2024 09:50 AM",
    modules: [
      { name: "notification.gateway", type: "File Path" },
      { name: "NotificationService", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      { name: "notifications/", indent: 1, isFolder: true },
      {
        name: "gateway.py",
        size: "6.3 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "service.py",
        size: "4.7 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "websocket.py",
        size: "5.1 KB",
        indent: 2,
        isFolder: false,
      },
      { name: "handlers/", indent: 2, isFolder: true },
      {
        name: "email_handler.py",
        size: "3.4 KB",
        indent: 3,
        isFolder: false,
      },
      {
        name: "push_handler.py",
        size: "2.9 KB",
        indent: 3,
        isFolder: false,
      },
      {
        name: "requirements.txt",
        size: "654 B",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.5",
    date: "1 month ago",
    description:
      "Enhanced security with two-factor authentication",
    fileName: "2fa-security-v1.3.5.zip",
    fileSize: "16.9 MB",
    uploadDate: "Nov 8, 2024 14:30 PM",
    modules: [
      { name: "twoFactor.service", type: "File Path" },
      { name: "TwoFactorAuth", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      { name: "auth/", indent: 1, isFolder: true },
      { name: "two_factor/", indent: 2, isFolder: true },
      {
        name: "service.py",
        size: "5.6 KB",
        indent: 3,
        isFolder: false,
      },
      {
        name: "totp.py",
        size: "3.8 KB",
        indent: 3,
        isFolder: false,
      },
      {
        name: "backup_codes.py",
        size: "2.1 KB",
        indent: 3,
        isFolder: false,
      },
      { name: "middleware/", indent: 1, isFolder: true },
      {
        name: "verify_2fa.py",
        size: "2.5 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "requirements.txt",
        size: "534 B",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: false,
  },
  {
    version: "v1.3.4",
    date: "2 months ago",
    description: "Added file upload and storage management",
    fileName: "storage-system-v1.3.4.zip",
    fileSize: "32.1 MB",
    uploadDate: "Oct 22, 2024 10:15 AM",
    modules: [
      { name: "storage.service", type: "File Path" },
      { name: "S3Adapter", type: "Class Name" },
    ],
    fileStructure: [
      { name: "src/", indent: 0, isFolder: true },
      { name: "storage/", indent: 1, isFolder: true },
      {
        name: "service.py",
        size: "8.2 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "s3_adapter.py",
        size: "6.4 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "local_adapter.py",
        size: "4.1 KB",
        indent: 2,
        isFolder: false,
      },
      { name: "validators/", indent: 2, isFolder: true },
      {
        name: "file_validator.py",
        size: "3.7 KB",
        indent: 3,
        isFolder: false,
      },
      {
        name: "image_validator.py",
        size: "2.9 KB",
        indent: 3,
        isFolder: false,
      },
      { name: "utils/", indent: 1, isFolder: true },
      {
        name: "file_utils.py",
        size: "5.3 KB",
        indent: 2,
        isFolder: false,
      },
      {
        name: "requirements.txt",
        size: "782 B",
        indent: 0,
        isFolder: false,
      },
      {
        name: "config.yaml",
        size: "1.4 KB",
        indent: 0,
        isFolder: false,
      },
    ],
    isLatest: false,
  },
];

// Repository별 Zip 버전 데이터 매핑
const repositoryZipVersionsMap: Record<
  string,
  ZipVersionData[]
> = {
  "legacy-archive-2023": [
    {
      version: "v1.0.0",
      date: "2 days ago",
      description: "Archived code for the V1 infrastructure",
      fileName: "legacy-archive-2023.zip",
      fileSize: "156.8 MB",
      uploadDate: "Jan 6, 2025 11:30 AM",
      modules: [
        { name: "legacy.service", type: "File Path" },
        { name: "LegacyConfig", type: "Class Name" },
      ],
      fileStructure: [
        { name: "legacy/", indent: 0, isFolder: true },
        { name: "v1/", indent: 1, isFolder: true },
        {
          name: "app.py",
          size: "12.4 KB",
          indent: 2,
          isFolder: false,
        },
        {
          name: "models.py",
          size: "8.7 KB",
          indent: 2,
          isFolder: false,
        },
        { name: "config/", indent: 1, isFolder: true },
        {
          name: "settings.json",
          size: "1.2 KB",
          indent: 2,
          isFolder: false,
        },
        {
          name: "README.md",
          size: "5.1 KB",
          indent: 0,
          isFolder: false,
        },
      ],
      isLatest: true,
    },
    {
      version: "v0.9.5",
      date: "1 week ago",
      description: "Pre-archive preparation",
      fileName: "legacy-v0.9.5.zip",
      fileSize: "148.2 MB",
      uploadDate: "Dec 31, 2024 03:20 PM",
      modules: [
        { name: "app.module", type: "File Path" },
        { name: "AppLegacy", type: "Class Name" },
      ],
      fileStructure: [
        { name: "src/", indent: 0, isFolder: true },
        {
          name: "main.py",
          size: "10.1 KB",
          indent: 1,
          isFolder: false,
        },
        {
          name: "utils.py",
          size: "6.3 KB",
          indent: 1,
          isFolder: false,
        },
      ],
      isLatest: false,
    },
  ],
  "database-migrations": [
    {
      version: "v2.3.0",
      date: "1 day ago",
      description:
        "SQL migration scripts and schema definitions",
      fileName: "db-migrations-v2.3.0.zip",
      fileSize: "12.4 MB",
      uploadDate: "Jan 7, 2025 09:15 AM",
      modules: [
        { name: "migrations/001_init.sql", type: "File Path" },
        { name: "SchemaVersion", type: "Class Name" },
      ],
      fileStructure: [
        { name: "migrations/", indent: 0, isFolder: true },
        {
          name: "001_initial_schema.sql",
          size: "15.2 KB",
          indent: 1,
          isFolder: false,
        },
        {
          name: "002_add_users.sql",
          size: "8.4 KB",
          indent: 1,
          isFolder: false,
        },
        {
          name: "003_add_permissions.sql",
          size: "6.7 KB",
          indent: 1,
          isFolder: false,
        },
        { name: "schemas/", indent: 0, isFolder: true },
        {
          name: "user_schema.sql",
          size: "4.2 KB",
          indent: 1,
          isFolder: false,
        },
        {
          name: "README.md",
          size: "2.8 KB",
          indent: 0,
          isFolder: false,
        },
      ],
      isLatest: true,
    },
    {
      version: "v2.2.8",
      date: "5 days ago",
      description: "Added indexes for performance",
      fileName: "db-migrations-v2.2.8.zip",
      fileSize: "11.2 MB",
      uploadDate: "Jan 3, 2025 02:45 PM",
      modules: [
        {
          name: "migrations/add_indexes.sql",
          type: "File Path",
        },
        { name: "IndexManager", type: "Class Name" },
      ],
      fileStructure: [
        { name: "migrations/", indent: 0, isFolder: true },
        {
          name: "001_initial.sql",
          size: "14.8 KB",
          indent: 1,
          isFolder: false,
        },
        {
          name: "002_indexes.sql",
          size: "5.3 KB",
          indent: 1,
          isFolder: false,
        },
      ],
      isLatest: false,
    },
  ],
  "documentation-site": [
    {
      version: "v1.2.4",
      date: "3 days ago",
      description: "Developer documentation and API reference",
      fileName: "docs-site-v1.2.4.zip",
      fileSize: "45.6 MB",
      uploadDate: "Jan 5, 2025 04:20 PM",
      modules: [
        { name: "docs/api/index.md", type: "File Path" },
        { name: "DocConfig", type: "Class Name" },
      ],
      fileStructure: [
        { name: "docs/", indent: 0, isFolder: true },
        { name: "api/", indent: 1, isFolder: true },
        {
          name: "index.md",
          size: "12.3 KB",
          indent: 2,
          isFolder: false,
        },
        {
          name: "authentication.md",
          size: "8.7 KB",
          indent: 2,
          isFolder: false,
        },
        {
          name: "endpoints.md",
          size: "15.4 KB",
          indent: 2,
          isFolder: false,
        },
        { name: "guides/", indent: 1, isFolder: true },
        {
          name: "getting-started.md",
          size: "6.2 KB",
          indent: 2,
          isFolder: false,
        },
        {
          name: "quickstart.md",
          size: "4.8 KB",
          indent: 2,
          isFolder: false,
        },
        { name: "static/", indent: 1, isFolder: true },
        {
          name: "logo.png",
          size: "45.2 KB",
          indent: 2,
          isFolder: false,
        },
        {
          name: "config.json",
          size: "892 B",
          indent: 0,
          isFolder: false,
        },
      ],
      isLatest: true,
    },
    {
      version: "v1.2.3",
      date: "1 week ago",
      description: "Updated API examples",
      fileName: "docs-site-v1.2.3.zip",
      fileSize: "43.1 MB",
      uploadDate: "Dec 29, 2024 11:10 AM",
      modules: [
        { name: "docs/examples.md", type: "File Path" },
        { name: "ExampleConfig", type: "Class Name" },
      ],
      fileStructure: [
        { name: "docs/", indent: 0, isFolder: true },
        { name: "api/", indent: 1, isFolder: true },
        {
          name: "index.md",
          size: "11.8 KB",
          indent: 2,
          isFolder: false,
        },
        {
          name: "examples.md",
          size: "9.3 KB",
          indent: 2,
          isFolder: false,
        },
      ],
      isLatest: false,
    },
  ],
};

export default function RepositoryDetail({
  repository,
  onBack,
  onEdit,
  onDelete,
}: RepositoryDetailProps) {
  const isGit = repository.source === "git";
  const isZip = repository.source === "zip";

  const [selectedVersionIndex, setSelectedVersionIndex] =
    useState(0);

  // 탭 상태 관리 (버전 정보/Detected Modules 통합 카드용)
  const [activeTab, setActiveTab] = useState<
    "info" | "modules" | "monitoring" | "flow" | "graph" | "table" | "newTable" | "twoTable"
  >("info");

  // Monitoring 패널 상태 관리
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // 오른쪽 탭 상태 관리 (Version History / Node Info)
  const [rightTab, setRightTab] = useState<"version" | "nodeInfo">("version");
  const [selectedFlowNode, setSelectedFlowNode] = useState<any>(null);

  // Log Modal 상태 관리
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  // Resource Setting Modal 상태 관리
  const [
    isResourceSettingModalOpen,
    setIsResourceSettingModalOpen,
  ] = useState(false);

  // 로딩 상태 관리
  const [isLoading, setIsLoading] = useState(false);

  // Mock Chart 초기 데이터
  const mockChartData = [
    {
      id: "cpu",
      title: "CPU Usage (%)",
      graphType: "line" as const,
      graphValue: { xData: [], yData: [] },
      enabled: true,
      enableToggle: true,
      showAverage: true, // CPU는 평균선 표시
    },
    {
      id: "memory",
      title: "Memory Usage (MB)",
      graphType: "line" as const,
      graphValue: { xData: [], yData: [] },
      enabled: true,
      enableToggle: true,
      showAverage: true, // Memory는 평균선 표시
    },
    {
      id: "pods",
      title: "Node별 GPU 개수",
      graphType: "bar" as const,
      graphValue: { xData: [], yData: [] },
      enabled: true,
      enableToggle: false,
      showAverage: false, // Pods는 평균선 표시 안함
    },
    {
      id: "nodes-cpu",
      title: "Nodes CPU Usage (%)",
      graphType: "line" as const,
      graphValue: { xData: [], series: [] },
      enabled: true,
      enableToggle: true,
      isMultiLine: true,
    },
    {
      id: "nodes-memory",
      title: "Nodes Memory Usage (MB)",
      graphType: "line" as const,
      graphValue: { xData: [], series: [] },
      enabled: true,
      enableToggle: true,
      isMultiLine: true,
    },
  ];

  const [monitoringCharts, setMonitoringCharts] =
    useState(mockChartData);

  // MonitoringGrid ref 추가
  const monitoringGridRef = useRef<MonitoringGridHandle>(null);

  // Debounce를 위한 마지막 클릭 시간 추적
  const lastDataUpdateRef = useRef<number>(0);

  // 노드 개수 정의 (확장 가능: 최대 10개)
  const NODE_COUNT = 10;
  const nodeNames = Array.from(
    { length: NODE_COUNT },
    (_, i) => `node-${i + 1}`,
  );

  // 노드별 리소스 데이터 상태
  const [nodeResourceData, setNodeResourceData] = useState<
    NodeData[]
  >(
    nodeNames.map((name, index) => ({
      id: `node-${index + 1}`,
      status: (index === 2
        ? "Stopped"
        : index === 5
          ? "Error"
          : "Running") as "Running" | "Stopped" | "Error",
      category: index < 3 ? "Master" : "Worker",
      name: name,
      cpu: {
        value: Math.floor(Math.random() * 8) + 1,
        max: 16,
      },
      memory: {
        value: Math.floor(Math.random() * 16) + 4,
        max: 32,
      },
      gpu: {
        value: Math.floor(Math.random() * 2),
        max: 4,
      },
      pod: Math.floor(Math.random() * 20) + 5,
    })),
  );

  // 리소스 설정 저장 핸들러
  const handleSaveResourceSettings = async (
    updatedData: NodeData[],
  ) => {
    setIsLoading(true);

    // API 호출 시뮬레이션 (2초 지연)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setNodeResourceData(updatedData);
    console.log("Updated node resource data:", updatedData);

    setIsLoading(false);
  };

  // 실시간 모니터링 데이터 상태
  const [monitoringData, setMonitoringData] = useState(() => ({
    cpu: {
      xData: [] as string[],
      yData: [] as number[],
    },
    memory: {
      xData: [] as string[],
      yData: [] as number[],
    },
    pods: {
      xData: ["node-1", "node-2", "node-3", "node-4"],
      yData: [12, 8, 15, 10],
    },
    nodesCpu: {
      xData: [] as string[],
      nodes: {} as Record<string, number[]>,
    },
    nodesMemory: {
      xData: [] as string[],
      nodes: {} as Record<string, number[]>,
    },
  }));

  // API 데이터를 저장하는 state 추가
  const [lastApiData, setLastApiData] =
    useState<ApiResponse | null>(null);

  // 시간 포맷팅 함수
  const formatTime = (date: Date) => {
    return `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}:${date.getSeconds().toString().padStart(2, "0")}`;
  };

  // API 응답 데이터 타입 정의 (새로운 구조)
  interface ApiMetric {
    limits: number;
    requests: number;
    unit: string;
    vals: number[];
  }

  interface ApiNodeData {
    pod_num: number;
    created: string;
    disk?: ApiMetric;
    cpu?: ApiMetric;
    iops?: ApiMetric;
    gpu?: ApiMetric;
    mem?: ApiMetric;
    network?: ApiMetric;
  }

  interface ApiResponse {
    [nodeName: string]: ApiNodeData;
  }

  // API 응답의 키를 serv_tgt_id에서 serv_tgt_nm으로 변환하는 함수
  const transformApiResponseKeys = (
    apiResponse: ApiResponse,
    services?: Repository["services"]
  ): ApiResponse => {
    if (!services || services.length === 0) {
      return apiResponse;
    }

    // serv_tgt_id -> serv_tgt_nm 매핑 생성
    const idToNameMap = new Map<string, string>();
    services.forEach((service) => {
      idToNameMap.set(service.serv_tgt_id, service.serv_tgt_nm);
    });

    // 키를 변환한 새 객체 생성
    const transformedResponse: ApiResponse = {};
    
    Object.keys(apiResponse).forEach((servTgtId) => {
      const displayName = idToNameMap.get(servTgtId) || servTgtId;
      const nodeData = apiResponse[servTgtId];
      
      // 새 구조에서는 nodeData가 ApiNodeData 객체이므로 그대로 할당
      transformedResponse[displayName] = nodeData;
    });

    return transformedResponse;
  };

  // API 데이터를 그래프 형식으로 변환하는 함수
  const transformApiDataToChartData = (
    apiData: ApiResponse,
  ) => {
    const now = new Date();
    const nodeNames = Object.keys(apiData);

    // 모든 노드 중 가장 긴 데이터 배열 길이를 찾기
    let dataLength = 12; // 기본값
    nodeNames.forEach((nodeName) => {
      const nodeData = apiData[nodeName];
      if (nodeData) {
        if (nodeData.cpu?.vals) {
          dataLength = Math.max(dataLength, nodeData.cpu.vals.length);
        }
        if (nodeData.mem?.vals) {
          dataLength = Math.max(dataLength, nodeData.mem.vals.length);
        }
      }
    });

    // 시간 레이블 생성 (데이터 개수만큼, 10초 간격)
    const xData: string[] = [];
    for (let i = dataLength - 1; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 10000);
      xData.push(formatTime(time));
    }

    // 노드별 데이터 수집
    const nodesCpuData: Record<string, number[]> = {};
    const nodesMemoryData: Record<string, number[]> = {};
    const nodesGpuRequests: Record<string, number> = {};

    nodeNames.forEach((nodeName) => {
      const nodeData = apiData[nodeName];

      if (nodeData) {
        // CPU 데이터 (vals 배열 사용)
        if (nodeData.cpu?.vals) {
          const cpuData = nodeData.cpu.vals.map((v) =>
            parseFloat(v.toString()),
          );
          // 앞부분을 0으로 패딩 (최근 데이터가 오른쪽에 오도록)
          const padding = dataLength - cpuData.length;
          nodesCpuData[nodeName] = padding > 0 
            ? [...Array(padding).fill(0), ...cpuData]
            : cpuData;
        } else {
          nodesCpuData[nodeName] = Array(dataLength).fill(0);
        }

        // Memory 데이터 (vals 배열 사용, MB 단위 그대로)
        if (nodeData.mem?.vals) {
          const memData = nodeData.mem.vals.map(
            (v) => parseFloat(v.toString()),
          );
          // 앞부분을 0으로 패딩
          const padding = dataLength - memData.length;
          nodesMemoryData[nodeName] = padding > 0
            ? [...Array(padding).fill(0), ...memData]
            : memData;
        } else {
          nodesMemoryData[nodeName] = Array(dataLength).fill(0);
        }

        // GPU requests 값 (막대 그래프용)
        if (nodeData.gpu?.requests) {
          nodesGpuRequests[nodeName] = 
            typeof nodeData.gpu.requests === 'number' 
              ? nodeData.gpu.requests 
              : parseFloat(nodeData.gpu.requests.toString());
        } else {
          nodesGpuRequests[nodeName] = 0;
        }
      }
    });

    // 전체 서비스 CPU/Memory 계산 (모든 노드 합산)
    const totalCpuData: number[] = Array(dataLength).fill(0);
    const totalMemoryData: number[] = Array(dataLength).fill(0);

    nodeNames.forEach((nodeName) => {
      if (nodesCpuData[nodeName]) {
        nodesCpuData[nodeName].forEach((val, idx) => {
          totalCpuData[idx] += val;
        });
      }
      if (nodesMemoryData[nodeName]) {
        nodesMemoryData[nodeName].forEach((val, idx) => {
          totalMemoryData[idx] += val;
        });
      }
    });

    // GPU 막대 그래프 데이터
    const gpuBarData = {
      xData: nodeNames,
      yData: nodeNames.map((name) => nodesGpuRequests[name]),
    };

    return {
      xData,
      totalCpuData,
      totalMemoryData,
      nodesCpuData,
      nodesMemoryData,
      gpuBarData,
    };
  };

  // repository.sts_cd 상태 확인
  const isRunning = repository.sts_cd === "running";

  // 초기 데이터 생성
  useEffect(() => {
    // running 상태가 아니면 데이터 초기화하지 않음
    if (!isRunning) {
      // 데이터 초기화 (비어있는 상태)
      setMonitoringData({
        cpu: { xData: [], yData: [] },
        memory: { xData: [], yData: [] },
        pods: { xData: [], yData: [] },
        nodesCpu: { xData: [], nodes: {} },
        nodesMemory: { xData: [], nodes: {} },
      });
      setLastApiData(null);
      return;
    }

    // 초기 데이터 로드
    fetchAndUpdateMonitoringData();
  }, [isRunning]);

  // 5초마다 데이터 자동 업데이트 (running 상태일 때만)
  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => {
      fetchAndUpdateMonitoringData();
    }, 5000); // 5초마다 실행

    return () => clearInterval(intervalId);
  }, [isRunning]);

  // 수동으로 데이터를 추가하는 함수 (debounce 1초)
  const handleAddDataPoint = () => {
    const now = Date.now();

    // 1초 이내에 재클릭 방지
    if (now - lastDataUpdateRef.current < 1000) {
      return;
    }

    lastDataUpdateRef.current = now;

    // 공통 함수 사용
    fetchAndUpdateMonitoringData();
  };

  // Mock API 데이터 생성 함수 (실제로는 백엔드 API 호출)
  const generateMockApiData = async (
    services?: Repository["services"]
  ): Promise<ApiResponse> => {
    // TODO: 실제 백엔드 API 호출로 교체
    // const response = await fetch('/api/monitoring/data');
    // const rawApiData = await response.json();
    
    // 실제 백엔드 응답을 transformApiResponseKeys로 변환
    // return transformApiResponseKeys(rawApiData, services);

    // Mock 데이터 생성 (개발용)
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockNodes = [
          "WF_ENG_FPF8M852A",
          "RAG_RETR_D0AF77_node",
          "RAG_GEN_8948E7_node",
        ];
        
        const apiData: ApiResponse = {};

        mockNodes.forEach((nodeName, nodeIndex) => {
          // 각 노드에 CPU와 Memory 값 생성 (100개 데이터 포인트)
          const dataLength = 100;
          const cpuVals = Array.from({ length: dataLength }, () =>
            parseFloat((
              Math.random() * 0.01 +
              0.003 +
              nodeIndex * 0.01
            ).toFixed(3))
          );
          const memVals = Array.from({ length: dataLength }, () =>
            parseFloat((Math.random() * 20 + 50 + nodeIndex * 10).toFixed(2))
          );
          const gpuRequests = nodeIndex === 2 ? 1 : 0; // RAG_GEN만 GPU 1개
          const cpuLimits = nodeIndex === 2 ? 8 : 1;
          const cpuRequestsVal = nodeIndex === 2 ? 4 : (nodeIndex === 1 ? 0.2 : 0.1);
          const memLimits = nodeIndex === 2 ? 32768 : 1024;
          const memRequests = nodeIndex === 2 ? 16384 : (nodeIndex === 1 ? 500 : 100);

          apiData[nodeName] = {
            pod_num: 1,
            created: Math.floor(Date.now() / 1000).toString(),
            cpu: {
              limits: cpuLimits,
              requests: cpuRequestsVal,
              unit: "%",
              vals: cpuVals,
            },
            mem: {
              limits: memLimits,
              requests: memRequests,
              unit: "MB",
              vals: memVals,
            },
            gpu: {
              limits: gpuRequests,
              requests: gpuRequests,
              unit: "Count",
              vals: Array(dataLength).fill(gpuRequests),
            },
            network: {
              limits: -1,
              requests: -1,
              unit: "MB",
              vals: Array(dataLength).fill(0),
            },
            iops: {
              limits: -1,
              requests: -1,
              unit: "MB",
              vals: Array(dataLength).fill(0),
            },
            disk: {
              limits: nodeIndex === 2 ? 8061013575.68 : 100003.84,
              requests: nodeIndex === 2 ? 8061013575.68 : 100003.84,
              unit: "GB",
              vals: Array(dataLength).fill(nodeIndex === 2 ? 8061013575.68 : 100003.84),
            },
          };
        });

        // 백엔드 응답을 변환
        const transformedData = transformApiResponseKeys(apiData, services);
        resolve(transformedData);
      }, 100); // 네트워크 지연 시뮬레이션
    });
  };

  // 모니터링 데이터 불러오기 및 업데이트 (공통 함수)
  const fetchAndUpdateMonitoringData = async () => {
    try {
      // 백엔드 API 호출 (현재는 Mock) - services 정보 전달
      const apiData = await generateMockApiData(repository.services);
      setLastApiData(apiData);

      // API 데이터를 차트 형식으로 변환 (이미 serv_tgt_nm으로 변환된 데이터)
      const chartData = transformApiDataToChartData(apiData);

      // 상태 업데이트
      setMonitoringData({
        cpu: {
          xData: chartData.xData,
          yData: chartData.totalCpuData,
        },
        memory: {
          xData: chartData.xData,
          yData: chartData.totalMemoryData,
        },
        pods: {
          xData: chartData.gpuBarData.xData,
          yData: chartData.gpuBarData.yData,
        },
        nodesCpu: {
          xData: chartData.xData,
          nodes: chartData.nodesCpuData,
        },
        nodesMemory: {
          xData: chartData.xData,
          nodes: chartData.nodesMemoryData,
        },
      });
    } catch (error) {
      console.error("Failed to fetch monitoring data:", error);
    }
  };

  // Monitoring 탭 활성화 시 차트 resize
  useEffect(() => {
    if (activeTab === "monitoring") {
      // DOM 업데이트 후 resize 실행
      const timers = [
        setTimeout(() => {
          monitoringGridRef.current?.resizeAllCharts();
        }, 100),
        setTimeout(() => {
          monitoringGridRef.current?.resizeAllCharts();
        }, 300),
        setTimeout(() => {
          monitoringGridRef.current?.resizeAllCharts();
        }, 500),
      ];

      return () => {
        timers.forEach((timer) => clearTimeout(timer));
      };
    }
  }, [activeTab]);

  // 실시간 모니터링 데이터를 ResourceBar 형식으로 변환
  const getResourceBarData = () => {
    // 가장 최근 ��이터 (마지막 인덱스)
    const latestCpu =
      monitoringData.cpu.yData.length > 0
        ? monitoringData.cpu.yData[
            monitoringData.cpu.yData.length - 1
          ]
        : 0;
    const latestMemory =
      monitoringData.memory.yData.length > 0
        ? monitoringData.memory.yData[
            monitoringData.memory.yData.length - 1
          ]
        : 0;

    // GPU 개수: nodes별 gpu.requests를 합친 숫자 (단순 개수)
    let totalGpuRequests = 0;
    if (lastApiData) {
      totalGpuRequests = Object.values(lastApiData).reduce(
        (sum, nodeData) => {
          if (nodeData && nodeData.gpu?.requests) {
            const gpuVal = typeof nodeData.gpu.requests === 'number' 
              ? nodeData.gpu.requests 
              : parseFloat(nodeData.gpu.requests.toString());
            return sum + gpuVal;
          }
          return sum;
        },
        0,
      );
    }

    // Pods 개수: nodes별 pod_num을 합친 숫자 (단순 개수)
    let totalPods = 0;
    if (lastApiData) {
      totalPods = Object.values(lastApiData).reduce(
        (sum, nodeData) => sum + (nodeData?.pod_num || 0),
        0,
      );
    }

    // Memory threshold: 각 노드들의 mem.requests를 합친 숫자 (MB 단위)
    let memoryThreshold = 0;
    if (lastApiData) {
      memoryThreshold = Object.values(lastApiData).reduce(
        (sum, nodeData) => {
          if (nodeData && nodeData.mem?.requests) {
            const memVal = typeof nodeData.mem.requests === 'number' 
              ? nodeData.mem.requests 
              : parseFloat(nodeData.mem.requests.toString());
            return sum + memVal;
          }
          return sum;
        },
        0,
      );
    }

    // CPU threshold는 100%로 유지
    const cpuThreshold = 100;

    return {
      cpu: {
        currentValue: latestCpu,
        threshold: cpuThreshold,
        percentage: (latestCpu / cpuThreshold) * 100,
        unit: "%",
      },
      gpu: {
        currentValue: totalGpuRequests,
        threshold: 0, // GPU는 단순 개수만 표시하므로 threshold 없음
        percentage: 0, // percentage 계산 안함
        unit: "",
      },
      memory: {
        currentValue: latestMemory,
        threshold: memoryThreshold,
        percentage:
          memoryThreshold > 0
            ? (latestMemory / memoryThreshold) * 100
            : 0,
        unit: "MB",
      },
      pod: {
        currentValue: totalPods,
        threshold: 0, // Pods는 단순 개수만 표시하므로 threshold 없음
        percentage: 0, // percentage 계산 안함
      },
    };
  };

  // Pro 버전 Resource Data (Monitoring 탭용)
  // const mockProResourceData = {
  //   cpu: {
  //     currentValue: 45,
  //     threshold: 80,
  //     percentage: 56,
  //     trend: "up" as const,
  //     trendValue: 5.2,
  //     avgValue: 42,
  //     peakValue: 68,
  //   },
  //   gpu: {
  //     currentValue: 92,
  //     threshold: 90,
  //     percentage: 102,
  //     trend: "up" as const,
  //     trendValue: 12.5,
  //     avgValue: 85,
  //     peakValue: 95,
  //   },
  //   disk: {
  //     currentValue: 125.5,
  //     threshold: 200,
  //     percentage: 63,
  //     unit: "GB",
  //     trend: "stable" as const,
  //     trendValue: 0.8,
  //     avgValue: 120.2,
  //     peakValue: 145.8,
  //   },
  //   traffic: {
  //     currentValue: 850,
  //     threshold: 1000,
  //     percentage: 85,
  //     unit: "Mbps",
  //     trend: "down" as const,
  //     trendValue: -3.4,
  //     avgValue: 780,
  //     peakValue: 920,
  //   },
  //   pod: {
  //     currentValue: 8,
  //     threshold: 10,
  //     percentage: 80,
  //     trend: "stable" as const,
  //     trendValue: 0,
  //     avgValue: 7.5,
  //     peakValue: 9,
  //   },
  // };

  // Requirements.txt 데이터
  const requirementsText = `Pillow==11.0.0\nopencv-python==4.7.0.68\nopencv-python-headless==4.11.0.86\nopencv-contrib-python==4.6.0.66\nopencv-contrib-python-headless==4.6.0.66\npython-dotenv\nnatsort==8.4.0\nnumpy==1.26.4\nnltk==3.9.1\npandas==2.2.3\nrequests==2.32.5\ntorch==2.7.0\ntqdm==4.67.0\ntransformers==4.51.1\ntritonclient==2.62.0\nPyYAML==6.0.2`;

  // Requirements.txt 파싱 함수
  const parseRequirements = (text: string) => {
    return text
      .split("\n")
      .filter((line) => line.trim())
      .map((line) => {
        const trimmed = line.trim();
        if (trimmed.includes("==")) {
          const [packageName, version] = trimmed.split("==");
          return { packageName, operator: "==", version };
        } else {
          return {
            packageName: trimmed,
            operator: null,
            version: null,
          };
        }
      });
  };

  const requirements = parseRequirements(requirementsText);

  // Repository 이름에 따라 적절한 버전 데이터 선택
  let versionsData: (GitVersionData | ZipVersionData)[];

  if (isGit) {
    versionsData =
      repositoryVersionsMap[repository.name] || gitVersionsData;
  } else {
    versionsData =
      repositoryZipVersionsMap[repository.name] ||
      zipVersionsData;
  }

  const currentVersion = versionsData[selectedVersionIndex];

  const currentGitVersion = isGit
    ? (currentVersion as GitVersionData)
    : null;
  const currentZipVersion = isZip
    ? (currentVersion as ZipVersionData)
    : null;

  const handleEdit = () => {
    if (onEdit) {
      if (isGit && currentGitVersion) {
        onEdit({
          repositoryName: repository.name,
          description: currentGitVersion.description,
          gitUrl: `https://github.com/user/${repository.name}.git`,
          branch: currentGitVersion.branch,
          commit: currentGitVersion.commit,
          commitMessage: currentGitVersion.commitMessage,
          scope: currentGitVersion.scope,
          modules: currentGitVersion.modules,
        });
      } else if (isZip && currentZipVersion) {
        onEdit({
          repositoryName: repository.name,
          description: currentZipVersion.description,
          fileName: currentZipVersion.fileName,
          fileSize: currentZipVersion.fileSize,
          uploadDate: currentZipVersion.uploadDate,
          modules: currentZipVersion.modules,
          fileStructure: currentZipVersion.fileStructure,
        });
      }
    }
  };

  return (
    <Container>
      <TopBar>
        <TopBarLeft>
          <ProjectInfo>
            <div className="back-button" onClick={onBack}>
              <ArrowLeft size={18} />
            </div>
            <div className="icon-box">
              {isGit ? (
                <GitBranch size={18} />
              ) : (
                <Upload size={18} />
              )}
            </div>
            <Txt
              variant="heading.small"
              weight="semibold"
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {repository.name}
            </Txt>
          </ProjectInfo>
          <ResourceBarWrapper>
            <ResourceBar
              resources={getResourceBarData()}
              inline={true}
            />
          </ResourceBarWrapper>
        </TopBarLeft>
        <div style={{ display: "flex", gap: "12px" }}>
          <Button
            $variant="outline"
            onClick={() => setIsResourceSettingModalOpen(true)}
            disabled={!isRunning}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Settings size={16} />
            리소스 설정
          </Button>
          <Button
            $variant="outline"
            onClick={() => setIsLogModalOpen(true)}
            disabled={!isRunning}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Terminal size={16} />
            Logs
          </Button>
        </div>
      </TopBar>

      <ContentWrapper>
        <Grid>
          <Card>
            <CardHeader>
              <TabList>
                <Tab
                  $active={activeTab === "info"}
                  onClick={() => setActiveTab("info")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    버전 정보
                  </Txt>
                </Tab>
                <Tab
                  $active={activeTab === "modules"}
                  onClick={() => setActiveTab("modules")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    Detected Modules
                  </Txt>
                </Tab>
                <Tab
                  $active={activeTab === "monitoring"}
                  onClick={() => setActiveTab("monitoring")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    Monitoring
                  </Txt>
                </Tab>
                <Tab
                  $active={activeTab === "flow"}
                  onClick={() => setActiveTab("flow")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    Flow Info
                  </Txt>
                </Tab>
                <Tab
                  $active={activeTab === "graph"}
                  onClick={() => setActiveTab("graph")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    Data Graph
                  </Txt>
                </Tab>
                <Tab
                  $active={activeTab === "table"}
                  onClick={() => setActiveTab("table")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    Table Info
                  </Txt>
                </Tab>
                <Tab
                  $active={activeTab === "newTable"}
                  onClick={() => setActiveTab("newTable")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    New Table Info
                  </Txt>
                </Tab>
                <Tab
                  $active={activeTab === "twoTable"}
                  onClick={() => setActiveTab("twoTable")}
                >
                  <Txt variant="body.medium" weight="semibold">
                    Two Table Info
                  </Txt>
                </Tab>
              </TabList>

              {activeTab === "monitoring" && (
                <ControlsWrapper>
                  <ChartControlsPanel $isOpen={isPanelOpen}>
                    <PanelHeader>
                      <Txt
                        variant="body.medium"
                        weight="bold"
                        as="h4"
                        style={{ margin: 0 }}
                      >
                        Chart Controls
                      </Txt>
                    </PanelHeader>
                    {monitoringCharts.map((chart) => (
                      <ChartToggleButton
                        key={chart.id}
                        $active={chart.enabled}
                        onClick={() =>
                          monitoringGridRef.current?.toggleChart(
                            chart.id,
                          )
                        }
                      >
                        {chart.enabled ? <Eye /> : <EyeOff />}
                        <Txt
                          variant="label.small"
                          weight="medium"
                        >
                          {chart.title}
                        </Txt>
                      </ChartToggleButton>
                    ))}
                  </ChartControlsPanel>

                  <IconButton
                    onClick={() => setIsPanelOpen(!isPanelOpen)}
                    title="Chart Controls"
                    disabled={!isRunning}
                  >
                    <Settings />
                  </IconButton>
                  <IconButton
                    onClick={handleAddDataPoint}
                    title={isRunning ? "Add Data Point (Max 1/sec)" : "Repository not running"}
                    disabled={!isRunning}
                  >
                    <RotateCcw />
                  </IconButton>
                  <IconButton
                    onClick={() =>
                      monitoringGridRef.current?.compactLayout()
                    }
                    title="Compact Layout"
                    disabled={!isRunning}
                  >
                    <AlignVerticalJustifyStart />
                  </IconButton>
                  <IconButton
                    onClick={() =>
                      monitoringGridRef.current?.resetLayout()
                    }
                    title="Reset Layout"
                    disabled={!isRunning}
                  >
                    <RefreshCw />
                  </IconButton>
                </ControlsWrapper>
              )}
            </CardHeader>

            <CardContent>
              {activeTab === "info" && (
                <InfoGrid>
                  <InfoRow>
                    <Txt
                      variant="label.small"
                      weight="medium"
                      color={colors.text.secondary}
                    >
                      Description
                    </Txt>
                    <Txt
                      variant="label.small"
                      weight="medium"
                      style={{
                        textAlign: "right",
                        maxWidth: "60%",
                        wordBreak: "break-all",
                      }}
                    >
                      {currentVersion.description}
                    </Txt>
                  </InfoRow>

                  {isGit && currentGitVersion && (
                    <>
                      <InfoRow>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          color={colors.text.secondary}
                        >
                          Git URL
                        </Txt>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          style={{
                            textAlign: "right",
                            maxWidth: "60%",
                            wordBreak: "break-all",
                          }}
                        >
                          https://github.com/user/
                          {repository.name}
                          .git
                        </Txt>
                      </InfoRow>
                      <InfoRow>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          color={colors.text.secondary}
                        >
                          Selected Branch
                        </Txt>
                        <span className="value">
                          <Badge type="success">
                            <Txt
                              variant="label.small"
                              weight="medium"
                            >
                              {currentGitVersion.branch}
                            </Txt>
                          </Badge>
                        </span>
                      </InfoRow>
                      <InfoRow>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          color={colors.text.secondary}
                        >
                          Selected Commit
                        </Txt>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          style={{
                            textAlign: "right",
                            maxWidth: "60%",
                            wordBreak: "break-all",
                          }}
                        >
                          {currentGitVersion.commit} -{" "}
                          {currentGitVersion.commitMessage}
                        </Txt>
                      </InfoRow>
                      <InfoRow>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          color={colors.text.secondary}
                        >
                          Selected Scope
                        </Txt>
                        <span className="value">
                          <Badge type="info">
                            <Txt
                              variant="label.small"
                              weight="medium"
                            >
                              {currentGitVersion.scope}
                            </Txt>
                          </Badge>
                        </span>
                      </InfoRow>
                    </>
                  )}
                  {isZip && currentZipVersion && (
                    <>
                      <InfoRow>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          color={colors.text.secondary}
                        >
                          File Name
                        </Txt>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          style={{
                            textAlign: "right",
                            maxWidth: "60%",
                            wordBreak: "break-all",
                          }}
                        >
                          {currentZipVersion.fileName}
                        </Txt>
                      </InfoRow>
                      <InfoRow>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          color={colors.text.secondary}
                        >
                          File Size
                        </Txt>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          style={{
                            textAlign: "right",
                            maxWidth: "60%",
                            wordBreak: "break-all",
                          }}
                        >
                          {currentZipVersion.fileSize}
                        </Txt>
                      </InfoRow>
                      <InfoRow>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          color={colors.text.secondary}
                        >
                          Upload Date
                        </Txt>
                        <Txt
                          variant="label.small"
                          weight="medium"
                          style={{
                            textAlign: "right",
                            maxWidth: "60%",
                            wordBreak: "break-all",
                          }}
                        >
                          {currentZipVersion.uploadDate}
                        </Txt>
                      </InfoRow>
                    </>
                  )}
                  <InfoRow>
                    <Txt
                      variant="label.small"
                      weight="medium"
                      color={colors.text.secondary}
                    >
                      Create Date
                    </Txt>
                    <Txt
                      variant="label.small"
                      weight="medium"
                      style={{
                        textAlign: "right",
                        maxWidth: "60%",
                        wordBreak: "break-all",
                      }}
                    >
                      {repository.lastUpdated}
                    </Txt>
                  </InfoRow>
                </InfoGrid>
              )}

              {activeTab === "modules" && (
                <VersionList>
                  {currentVersion.modules.map(
                    (module, index) => (
                      <ModuleItem key={index}>
                        <div className="version-info">
                          <div className="icon">
                            {module.type === "File Path" ? (
                              <FileCode size={16} />
                            ) : (
                              <Package size={16} />
                            )}
                          </div>
                          <div className="details">
                            <Txt
                              variant="body.medium"
                              weight="semibold"
                              style={{ marginBottom: "2px" }}
                            >
                              {module.name}
                            </Txt>
                            <Txt
                              variant="label.small"
                              weight="medium"
                              color={colors.text.secondary}
                            >
                              {module.type}
                            </Txt>
                          </div>
                        </div>
                      </ModuleItem>
                    ),
                  )}
                </VersionList>
              )}

              {activeTab === "monitoring" && (
                <>
                  {/* <div style={{ marginBottom: "20px" }}>
                    <ResourceBarPro
                      resources={mockProResourceData}
                    />
                  </div> */}
                  <MonitoringGrid
                    ref={monitoringGridRef}
                    disabled={!isRunning}
                    disabledMessage="Repository is not running. Please start the repository to view monitoring data."
                    chartsData={[
                      {
                        id: "cpu",
                        title: "CPU Usage (%)",
                        graphType: "line",
                        graphValue: monitoringData.cpu,
                        enabled: true,
                        enableToggle: true,
                        showAverage: true,
                        colorTheme: "basic", // 초록색 (기본)
                      },
                      {
                        id: "memory",
                        title: "Memory Usage (MB)",
                        graphType: "line",
                        graphValue: monitoringData.memory,
                        enabled: true,
                        enableToggle: true,
                        showAverage: true,
                        colorTheme: "red", // 빨강 테마
                      },
                      {
                        id: "pods",
                        title: "Node별 GPU 개수",
                        graphType: "bar",
                        graphValue: monitoringData.pods,
                        enabled: true,
                        enableToggle: false,
                        showAverage: false,
                        colorTheme: "blue", // 초록색 (기본)
                      },
                      {
                        id: "nodes-cpu",
                        title: "Nodes CPU Usage (%)",
                        graphType: "line",
                        graphValue: {
                          xData: monitoringData.nodesCpu.xData,
                          series: Object.entries(
                            monitoringData.nodesCpu.nodes,
                          ).map(([name, data], index) => ({
                            name,
                            data,
                            color:
                              nodeColors[
                                index % nodeColors.length
                              ],
                          })),
                        },
                        enabled: true,
                        enableToggle: true,
                        isMultiLine: true,
                      },
                      {
                        id: "nodes-memory",
                        title: "Nodes Memory Usage (MB)",
                        graphType: "line",
                        graphValue: {
                          xData:
                            monitoringData.nodesMemory.xData,
                          series: Object.entries(
                            monitoringData.nodesMemory.nodes,
                          ).map(([name, data], index) => ({
                            name,
                            data,
                            color:
                              nodeColors[
                                index % nodeColors.length
                              ],
                          })),
                        },
                        enabled: true,
                        enableToggle: true,
                        isMultiLine: true,
                      },
                    ]}
                    onChartsChange={setMonitoringCharts}
                  />
                </>
              )}

              {activeTab === "flow" && (
                <div
                  style={{
                    height: "600px",
                    width: "100%",
                  }}
                >
                  <FlowComponent
                    graphInfo={{
                      nodes: sampleFlowNodes,
                      edges: sampleFlowEdges,
                    }}
                    onNodeClick={(node) => {
                      console.log("Selected node:", node);
                      setSelectedFlowNode(node);
                      if (node) {
                        setRightTab("nodeInfo");
                      }
                    }}
                  />
                </div>
              )}

              {activeTab === "graph" && (
                <div style={{ height: "640px", width: "100%" }}>
                  <DataLineageGraph />
                </div>
              )}

              {activeTab === "table" && (
                <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
                  <ExpandableTable
                    columns={TABLE_INFO_COLUMNS}
                    data={TABLE_INFO_DATA}
                    selectable={true}
                    expandable={false}
                  />
                </div>
              )}

              {activeTab === "newTable" && (
                <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
                  <CustomTable
                    selectable={true}
                    expandable={true}
                  />
                </div>
              )}

              {activeTab === "twoTable" && (
                <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "16px" }}>
                  <CustomTableTwo
                    columns={TWO_TABLE_COLUMNS}
                    data={TABLE_INFO_DATA}
                    pageSize={20}
                    totalCount={TABLE_INFO_DATA.length}
                    selectable={true}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <TabList>
              <Tab
                $active={rightTab === "version"}
                onClick={() => setRightTab("version")}
              >
                <Clock size={16} />
                <Txt variant="body.medium" weight="semibold">
                  Version History
                </Txt>
              </Tab>
              <Tab
                $active={rightTab === "nodeInfo"}
                onClick={() => setRightTab("nodeInfo")}
              >
                <Info size={16} />
                <Txt variant="body.medium" weight="semibold">
                  Node Info
                </Txt>
              </Tab>
            </TabList>

            {rightTab === "version" && (
              <VersionList>
                {versionsData.map((version, index) => (
                  <VersionItem
                    key={version.version}
                    selected={selectedVersionIndex === index}
                    onClick={() => setSelectedVersionIndex(index)}
                  >
                    <div className="version-info">
                      <div className="icon">
                        <Package size={16} />
                      </div>
                      <div className="details">
                        <div className="version-number">
                          {version.version}
                        </div>
                        <div className="version-date">
                          {version.date}
                        </div>
                      </div>
                    </div>
                    <div className="version-actions">
                      {version.isLatest && (
                        <Badge type="success">Latest</Badge>
                      )}
                      {selectedVersionIndex === index &&
                        !version.isLatest && (
                          <Badge type="primary">Selected</Badge>
                        )}
                    </div>
                  </VersionItem>
                ))}
              </VersionList>
            )}

            {rightTab === "nodeInfo" && (
              <NodeInfo selectedNode={selectedFlowNode} />
            )}
          </Card>
        </Grid>

        {isZip && currentZipVersion && (
          <FullWidthCard>
            <CardTitle>
              <FileCode size={20} />
              File Structure
            </CardTitle>
            <FileTree>
              {currentZipVersion.fileStructure.map(
                (file, index) => (
                  <FileItem key={index} $indent={file.indent}>
                    {file.isFolder ? (
                      <Package size={16} />
                    ) : (
                      <FileCode size={16} />
                    )}
                    <span className="file-name">
                      {file.name}
                    </span>
                    {file.size && (
                      <span className="file-size">
                        {file.size}
                      </span>
                    )}
                  </FileItem>
                ),
              )}
            </FileTree>
          </FullWidthCard>
        )}
      </ContentWrapper>

      {/* Log Modal */}
      <LogModal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        socketUrl={`${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.hostname}:8080/api/v1/logs/${repository.name}`}
        repositoryName={repository.name}
      />

      {/* Resource Setting Modal */}
      <ResourceSettingModal
        isOpen={isResourceSettingModalOpen}
        onClose={() => setIsResourceSettingModalOpen(false)}
        nodeData={nodeResourceData}
        onSave={handleSaveResourceSettings}
      />

      {/* Loading Component */}
      <Loading
        isLoading={isLoading}
        message="데이터를 불러오는 중..."
        fullscreen={false}
      />
    </Container>
  );
}