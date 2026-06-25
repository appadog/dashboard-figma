import { useState } from "react";
import styled from "styled-components";
import {
  FolderGit2,
  GitCommit,
  ChevronRight,
  Search,
  Folder,
  ChevronDown,
  Square,
  CheckSquare,
  GitBranch,
  CheckCircle2,
} from "lucide-react";
import ConfigureRelease from "./version/ConfigureRelease";
import VersionHistory from "./version/VersionHistory";

const Container = styled.div`
  min-width: 1000px;
  height: 100%;
  background-color: #f9fafb;
  display: flex;
  flex-direction: column;
`;

const TopBar = styled.div`
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ProjectInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  .icon-box {
    width: 36px;
    height: 36px;
    background-color: #dbeafe;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #2563eb;
  }

  .details {
    display: flex;
    flex-direction: column;
    gap: 3px;

    .project-name {
      color: #111827;
      font-size: 15px;
      font-weight: 600;
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #6b7280;

      svg {
        width: 12px;
        height: 12px;
      }
    }
  }
`;

const TopBarActions = styled.div`
  display: flex;
  gap: 12px;
`;

const CancelButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: white;
  color: #374151;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background-color: #f9fafb;
  }
`;

const CreateButton = styled.button`
  padding: 8px 20px;
  border: none;
  border-radius: 6px;
  background-color: #2563eb;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background-color: #1d4ed8;
  }
`;

const ContentWrapper = styled.div`
  flex: 1;
  overflow: hidden;
  padding: 24px;
  display: flex;
  gap: 20px;
`;

const MainColumns = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  height: 100%;
`;

const RightSidebar = styled.div`
  width: 280px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

const Card = styled.div`
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const CardHeader = styled.div`
  padding: 18px 20px;
  border-bottom: 1px solid #e5e7eb;

  .header-top {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;

    .number {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background-color: #2563eb;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 600;
    }

    h3 {
      margin: 0;
      color: #111827;
      font-size: 15px;
      font-weight: 600;
    }
  }

  .subtitle {
    color: #6b7280;
    font-size: 12px;
    padding-left: 34px;
  }
`;

const CardContent = styled.div`
  padding: 20px;
  flex: 1;
  overflow-y: auto;
`;

const SearchBox = styled.div`
  position: relative;
  margin-bottom: 16px;

  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #9ca3af;
    width: 16px;
    height: 16px;
  }

  input {
    width: 100%;
    padding: 10px 12px 10px 36px;
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    color: #111827;
    font-size: 13px;
    box-sizing: border-box;
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: #2563eb;
      background-color: #ffffff;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }

    &::placeholder {
      color: #9ca3af;
    }
  }
`;

const BranchSelector = styled.div`
  position: relative;
  margin-bottom: 12px;

  select {
    width: 100%;
    padding: 10px 36px 10px 36px;
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    color: #111827;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    appearance: none;
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: #2563eb;
      background-color: #ffffff;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
  }

  .branch-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #6b7280;
    pointer-events: none;
  }

  .chevron-icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #6b7280;
    pointer-events: none;
  }
`;

const CommitList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CommitItem = styled.div<{ selected?: boolean }>`
  padding: 12px;
  border-radius: 8px;
  background-color: ${(props) =>
    props.selected ? "#dbeafe" : "#ffffff"};
  border: 1px solid
    ${(props) => (props.selected ? "#3b82f6" : "#e5e7eb")};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: ${(props) =>
      props.selected ? "#dbeafe" : "#f9fafb"};
    border-color: ${(props) =>
      props.selected ? "#3b82f6" : "#d1d5db"};
  }

  .commit-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;

    .avatar {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: linear-gradient(
        135deg,
        #667eea 0%,
        #764ba2 100%
      );
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 10px;
      font-weight: 600;
      flex-shrink: 0;
    }

    .message {
      flex: 1;
      color: ${(props) =>
        props.selected ? "#1e40af" : "#374151"};
      font-size: 13px;
      font-weight: ${(props) =>
        props.selected ? "500" : "400"};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .check {
      color: ${(props) =>
        props.selected ? "#2563eb" : "transparent"};
      flex-shrink: 0;
    }
  }

  .commit-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-left: 34px;
    font-size: 11px;
    color: #6b7280;

    .hash {
      font-family: "Courier New", monospace;
      background-color: ${(props) =>
        props.selected ? "#bfdbfe" : "#f3f4f6"};
      padding: 2px 6px;
      border-radius: 3px;
      font-size: 11px;
      color: ${(props) =>
        props.selected ? "#1e40af" : "#6b7280"};
    }
  }
`;

const FolderTree = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const EmptyStateMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;

  .icon-wrapper {
    width: 56px;
    height: 56px;
    border-radius: 12px;
    background-color: #f3f4f6;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    color: #9ca3af;
  }

  .title {
    font-size: 14px;
    font-weight: 500;
    color: #374151;
    margin-bottom: 6px;
  }

  .description {
    font-size: 12px;
    color: #9ca3af;
    line-height: 1.5;
  }
`;

const RootLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  margin-bottom: 4px;

  .icon {
    color: #6b7280;
    flex-shrink: 0;
  }

  .name {
    flex: 1;
    color: #6b7280;
    font-size: 13px;
    font-weight: 500;
  }
`;

const FolderItem = styled.div<{
  selected?: boolean;
  indent?: number;
}>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  margin-left: ${(props) => 12 + (props.indent || 0) * 20}px;
  cursor: pointer;
  border-radius: 6px;
  background-color: ${(props) =>
    props.selected ? "#E6F7F4" : "transparent"};
  border: 1px solid transparent;
  transition: all 0.2s;

  &:hover {
    background-color: ${(props) =>
      props.selected ? "#E6F7F4" : "#f9fafb"};
  }

  .icon {
    color: ${(props) =>
      props.selected ? "#009178" : "#6b7280"};
    flex-shrink: 0;
  }

  .name {
    flex: 1;
    color: ${(props) =>
      props.selected ? "#009178" : "#374151"};
    font-size: 13px;
    font-weight: ${(props) => (props.selected ? "500" : "400")};
  }
`;

interface TreeNode {
  id: string;
  name: string;
  type: "folder" | "file";
  children?: TreeNode[];
  selected?: boolean;
}

interface VersionManagementProps {
  onBack: () => void;
}

export default function VersionManagement({
  onBack,
}: VersionManagementProps) {
  const [selectedCommit, setSelectedCommit] = useState<number | undefined>();
  const [selectedBranch, setSelectedBranch] = useState("main");
  const [selectedScope, setSelectedScope] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // 브랜치별 커밋 데이터
  const branchInfo = [
    {
      id: "main",
      commits: [
        {
          message: "Fix: User auth token expi...",
          author: "Ba",
          hash: "Ba2bc3",
          time: "2h ago",
        },
        {
          message: "Feat: Add payment gatew...",
          author: "af",
          hash: "af1dc4",
          time: "5h ago",
        },
        {
          message: "Refactor: Database conn...",
          author: "R2",
          hash: "R264f1",
          time: "1d ago",
        },
        {
          message: "Chore: Update dependen...",
          author: "41",
          hash: "41b2c3",
          time: "2d ago",
        },
      ],
    },
    {
      id: "develop",
      commits: [
        {
          message: "Test: Add unit tests for...",
          author: "Te",
          hash: "Te3ab2",
          time: "3h ago",
        },
        {
          message: "Docs: Update API docume...",
          author: "Do",
          hash: "Do9c1f",
          time: "6h ago",
        },
      ],
    },
    {
      id: "feature/auth",
      commits: [
        {
          message: "Feat: Implement OAuth2...",
          author: "Fe",
          hash: "Fe7d8e",
          time: "1h ago",
        },
      ],
    },
    {
      id: "feature/payment",
      commits: [
        {
          message: "Feat: Stripe integration...",
          author: "St",
          hash: "St4f5a",
          time: "4h ago",
        },
      ],
    },
  ];

  // 선택된 브랜치의 커밋 가져오기
  const selectedBranchData = branchInfo.find(
    (branch) => branch.id === selectedBranch
  );
  const commitsForBranch = selectedBranchData?.commits || [];

  // 검색 필터링
  const filteredCommits = commitsForBranch.filter((commit) => {
    const query = searchQuery.toLowerCase();
    return (
      commit.message.toLowerCase().includes(query) ||
      commit.hash.toLowerCase().includes(query)
    );
  });

  // JSON 트리 데이터
  const folderStructure: Record<string, any> = {
    src: {
      api: {
        hello: {
          access: {},
          controller: {},
          router: {},
          schema: {},
          service: {
            service: {
              service: {},
            },
          },
        },
      },
      utility: {},
    },
    test_sample: {},
    wheels: {},
  };

  // JSON을 TreeNode로 변환하는 함수
  const convertToTreeNodes = (
    obj: Record<string, any>,
    parentPath: string = "",
  ): TreeNode[] => {
    return Object.keys(obj).map((key) => {
      const currentPath = parentPath
        ? `${parentPath}/${key}`
        : key;
      const hasChildren =
        obj[key] &&
        typeof obj[key] === "object" &&
        Object.keys(obj[key]).length > 0;

      return {
        id: currentPath,
        name: key,
        type: "folder" as const,
        children: hasChildren
          ? convertToTreeNodes(obj[key], currentPath)
          : undefined,
      };
    });
  };

  const treeData = convertToTreeNodes(folderStructure);

  // 선택된 경로가 현재 경로의 상위 경로인지 확인
  const isParentPath = (
    childPath: string,
    parentPath: string,
  ): boolean => {
    return (
      childPath.startsWith(parentPath + "/") ||
      childPath === parentPath
    );
  };

  // 선택된 scope에 따라 동적으로 변경되는 모듈 정보 (각각 1개씩)
  const getModulesForScope = (scope: string) => {
    if (!scope) {
      return {
        filePath: "No scope selected",
        className: "Please select a folder",
      };
    }

    // scope에서 파일명 추출
    const parts = scope.split("/");
    const fileName = parts[parts.length - 1];

    return {
      filePath: `${scope}/${fileName}.py`,
      className: `${fileName.charAt(0).toUpperCase() + fileName.slice(1)}Class`,
    };
  };

  // 트리 노드 렌더링 (재귀)
  const renderTree = (
    nodes: TreeNode[],
    indent: number = 0,
  ): JSX.Element[] => {
    const result: JSX.Element[] = [];

    nodes.forEach((node) => {
      const isSelected = isParentPath(selectedScope, node.id);
      const hasChildren =
        node.children && node.children.length > 0;

      result.push(
        <FolderItem
          key={node.id}
          indent={indent}
          selected={isSelected}
          onClick={() => setSelectedScope(node.id)}
        >
          <div className="icon">
            <Folder size={16} />
          </div>
          <div className="name">{node.name}</div>
        </FolderItem>,
      );

      // 하위 폴더가 있으면 항상 표시
      if (hasChildren) {
        result.push(...renderTree(node.children!, indent + 1));
      }
    });

    return result;
  };

  return (
    <Container>
      <TopBar>
        <ProjectInfo>
          <div className="icon-box">
            <FolderGit2 size={18} />
          </div>
          <div className="details">
            <div className="project-name">backend-service</div>
            <div className="breadcrumb">
              <GitCommit size={12} />
              <span>versions</span>
              <ChevronRight size={12} />
              <span>new</span>
            </div>
          </div>
        </ProjectInfo>
        <TopBarActions>
          <CancelButton onClick={onBack}>Cancel</CancelButton>
          <CreateButton>Create Version</CreateButton>
        </TopBarActions>
      </TopBar>

      <ContentWrapper>
        <MainColumns>
          {/* Column 1: Select Commit */}
          <Card>
            <CardHeader>
              <div className="header-top">
                <div className="number">1</div>
                <h3>Select Commit</h3>
              </div>
            </CardHeader>
            <CardContent>
              <BranchSelector>
                <div className="branch-icon">
                  <GitBranch size={16} />
                </div>
                <select
                  value={selectedBranch}
                  onChange={(e) =>
                    setSelectedBranch(e.target.value)
                  }
                >
                  {branchInfo.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.id}
                    </option>
                  ))}
                </select>
                <div className="chevron-icon">
                  <ChevronDown size={16} />
                </div>
              </BranchSelector>
              <SearchBox>
                <Search />
                <input
                  type="text"
                  placeholder="Search hash or message..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </SearchBox>
              <CommitList>
                {filteredCommits.map((commit, index) => (
                  <CommitItem
                    key={index}
                    selected={selectedCommit === index}
                    onClick={() => setSelectedCommit(index)}
                  >
                    <div className="commit-header">
                      <div className="avatar">
                        {commit.author}
                      </div>
                      <div className="message">
                        {commit.message}
                      </div>
                      <div className="check">
                        <CheckCircle2 size={18} />
                      </div>
                    </div>
                    <div className="commit-meta">
                      <span className="hash">
                        {commit.hash}
                      </span>
                      <span>{commit.time}</span>
                    </div>
                  </CommitItem>
                ))}
              </CommitList>
            </CardContent>
          </Card>

          {/* Column 2: Select Scope */}
          <Card>
            <CardHeader>
              <div className="header-top">
                <div className="number">2</div>
                <h3>Select Scope</h3>
              </div>
              <div className="subtitle">
                {selectedScope ||
                  "Target specific module for release"}
              </div>
            </CardHeader>
            <CardContent>
              {selectedCommit !== undefined ? (
                <FolderTree>{renderTree(treeData)}</FolderTree>
              ) : (
                <EmptyStateMessage>
                  <div className="icon-wrapper">
                    <GitCommit size={24} />
                  </div>
                  <div className="title">커밋을 먼저 선택하세요</div>
                  <div className="description">
                    Select Commit에서 커밋을 선택하면<br />
                    폴더 구조가 표시됩니다
                  </div>
                </EmptyStateMessage>
              )}
            </CardContent>
          </Card>

          {/* Column 3: Configure Release */}
          <ConfigureRelease
            showNumber={true}
            modules={getModulesForScope(selectedScope)}
          />
        </MainColumns>

        {/* Right Sidebar: Version History */}
        <RightSidebar>
          <VersionHistory />
        </RightSidebar>
      </ContentWrapper>
    </Container>
  );
}