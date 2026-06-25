import { useState } from "react";
import styled from "styled-components";
// 새로운 구조의 컴포넌트 import
import RepositoryList from "./components/repository/RepositoryList";
import CreateRepository from "./components/CreateRepository";
import VersionManagement from "./components/VersionManagement";
import ZipUploadManagement from "./components/ZipUploadManagement";
import RepositoryDetail from "./components/RepositoryDetail";
import LNB from "./components/common/LNB";
import Dashboard from "./dashboard/Dashboard";
import Overview from "./overview/Overview";

const AppContainer = styled.div`
  display: flex;
  height: 100vh;
  background-color: #ffffff;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
    "Helvetica Neue", sans-serif;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
  min-width: 0;
`;

type Repository = {
  name: string;
  description: string;
  source: "git" | "zip" | "direct";
  lastUpdated: string;
  latestVersion?: string;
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
};

type EditData = {
  repositoryName: string;
  description: string;
  branch?: string;
  commit?: string;
  scope?: string;
  fileName?: string;
  fileSize?: string;
};

export type Screen =
  | "list"
  | "create"
  | "version"
  | "zip"
  | "detail"
  | "dashboard"
  | "overview";

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("dashboard");
  const [selectedRepository, setSelectedRepository] =
    useState<Repository | null>(null);
  const [activeMenuItem, setActiveMenuItem] =
    useState<string>("dashboard");
  const [lnbTheme, setLnbTheme] = useState<"dark" | "light">(
    "dark",
  ); // LNB 테마 상태

  const handleNavigate = (path: string) => {
    // path에서 메뉴 ID 추출 (예: '/account/general' -> 'account-general')
    const pathParts = path.split("/").filter(Boolean);
    if (pathParts.length >= 2) {
      const menuId = `${pathParts[0]}-${pathParts[1]}`;
      setActiveMenuItem(menuId);
    } else if (pathParts.length === 1) {
      setActiveMenuItem(pathParts[0]);
      // 메뉴 클릭 시 화면 전환
      if (pathParts[0] === "dashboard") {
        setCurrentScreen("dashboard");
      } else if (pathParts[0] === "repositories") {
        setCurrentScreen("list");
      } else if (pathParts[0] === "overview") {
        setCurrentScreen("overview");
      }
    }
  };

  const handleCreateRepository = () => {
    setCurrentScreen("create");
  };

  const handleValidateRepository = (
    type: "git" | "zip" = "git",
  ) => {
    if (type === "zip") {
      setCurrentScreen("zip");
    } else {
      setCurrentScreen("version");
    }
  };

  const handleBackToRepositories = () => {
    setCurrentScreen("list");
    setSelectedRepository(null);
    setActiveMenuItem("repositories");
  };

  const handleSelectRepository = (repo: Repository) => {
    // Mock services 데이터 추가 (백엔드에서 받아올 데이터)
    const mockServices = [
      {
        serv_tgt_id: "RAG_GEN_8948E7_node",
        serv_dtl_id: "01a3dc4d579941b282e765cea770b55e",
        serv_tgt_nm: "Generate Model",
        serv_tgt_role: "generation",
        primary_yn: "N",
        dpl_svc_ns: "ns-serving",
        dpl_svc_id: "da39fbc1ee374454b0f75f8a41f35886",
        dpl_svc_nm: "rag-gen-8948e7-node",
        gpu_type: "V100",
        serv_type: "MODEL",
        serv_engine_type: "vllm-v0.8.1",
        create_usr_id: "unknown",
        create_dt: "2026-02-13T08:02:04",
        update_usr_id: null,
        update_dt: "2026-02-19T02:16:39",
        resource: {
          serv_tgt_id: "RAG_GEN_8948E7_node",
          serv_resource_ctgr_cd: "WF",
          cpu_val: "4.0",
          cpu_max: "8.0",
          mem_val: "16384",
          mem_max: "32768",
          gpu_val: "1",
          gpu_max: "1",
          disk_val: null,
          disk_max: null,
          traffic_val: null,
          traffic_max: null,
          pod_val: "1",
          create_usr_id: "unknown",
          create_dt: "2026-02-13T08:02:04",
          update_usr_id: "unknown",
          update_dt: null,
        },
      },
      {
        serv_tgt_id: "RAG_RETR_D0AF77_node",
        serv_dtl_id: "01a3dc4d579941b282e765cea770b55e",
        serv_tgt_nm: "Retrieval",
        serv_tgt_role: "retrieval",
        primary_yn: "N",
        dpl_svc_ns: "ns-serving",
        dpl_svc_id: "73acb1b5def74e0daa73f7889c0dadf2",
        dpl_svc_nm: "rag-retr-d0af77-node",
        gpu_type: null,
        serv_type: "CODE",
        serv_engine_type: "wfcode",
        create_usr_id: "unknown",
        create_dt: "2026-02-13T08:02:04",
        update_usr_id: null,
        update_dt: "2026-02-19T02:17:23",
        resource: {
          serv_tgt_id: "RAG_RETR_D0AF77_node",
          serv_resource_ctgr_cd: "WF",
          cpu_val: "0.2",
          cpu_max: "1.0",
          mem_val: "500",
          mem_max: "1024",
          gpu_val: "0",
          gpu_max: "0",
          disk_val: null,
          disk_max: null,
          traffic_val: null,
          traffic_max: null,
          pod_val: "1",
          create_usr_id: "unknown",
          create_dt: "2026-02-13T08:02:04",
          update_usr_id: "unknown",
          update_dt: null,
        },
      },
      {
        serv_tgt_id: "WF_ENG_FPF8M852A",
        serv_dtl_id: "01a3dc4d579941b282e765cea770b55e",
        serv_tgt_nm: "Engine",
        serv_tgt_role: "engine",
        primary_yn: "Y",
        dpl_svc_ns: "ns-serving",
        dpl_svc_id: "c86cf03d699849769bb6f96c12727602",
        dpl_svc_nm: "wf-eng-fpf8m852a",
        gpu_type: null,
        serv_type: "WORKFLOW",
        serv_engine_type: "wfeng",
        create_usr_id: "unknown",
        create_dt: "2026-02-13T08:02:04",
        update_usr_id: null,
        update_dt: "2026-02-19T02:18:08",
        resource: {
          serv_tgt_id: "WF_ENG_FPF8M852A",
          serv_resource_ctgr_cd: "WF",
          cpu_val: "0.1",
          cpu_max: "1.0",
          mem_val: "100",
          mem_max: "1024",
          gpu_val: "0",
          gpu_max: "0",
          disk_val: null,
          disk_max: null,
          traffic_val: null,
          traffic_max: null,
          pod_val: "1",
          create_usr_id: "unknown",
          create_dt: "2026-02-13T08:02:04",
          update_usr_id: "unknown",
          update_dt: null,
        },
      },
    ];

    setSelectedRepository({
      ...repo,
      services: mockServices,
    });
    setCurrentScreen("detail");
  };

  const handleEditRepository = (data: EditData) => {
    // setEditData(data);
    if (selectedRepository) {
      if (selectedRepository.source === "git") {
        setCurrentScreen("version");
      } else if (selectedRepository.source === "zip") {
        setCurrentScreen("zip");
      }
    }
  };

  const handleDeleteRepository = () => {
    // Delete logic would go here
    console.log("Delete repository:", selectedRepository?.name);
    handleBackToRepositories();
  };

  return (
    <AppContainer>
      <LNB
        activeItem={activeMenuItem}
        onNavigate={handleNavigate}
        theme={lnbTheme}
      />
      <MainContent>
        {currentScreen === "list" && (
          <RepositoryList
            onCreateNew={handleCreateRepository}
            onSelectRepository={handleSelectRepository}
          />
        )}
        {currentScreen === "create" && (
          <CreateRepository
            onValidate={handleValidateRepository}
            onBack={handleBackToRepositories}
          />
        )}
        {currentScreen === "version" && (
          <VersionManagement
            onBack={handleBackToRepositories}
          />
        )}
        {currentScreen === "zip" && (
          <ZipUploadManagement
            onBack={handleBackToRepositories}
          />
        )}
        {currentScreen === "detail" && selectedRepository && (
          <RepositoryDetail
            repository={selectedRepository}
            onBack={handleBackToRepositories}
            onEdit={handleEditRepository}
            onDelete={handleDeleteRepository}
          />
        )}
        {currentScreen === "dashboard" && (
          <Dashboard onBack={handleBackToRepositories} />
        )}
        {currentScreen === "overview" && (
          <Overview onBack={handleBackToRepositories} />
        )}
      </MainContent>
    </AppContainer>
  );
}