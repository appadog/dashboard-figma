import { useState, useEffect } from "react";
import styled from "styled-components";
import { colors } from "../../styles/theme";
import { Txt } from "../typography/Text";

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 8px;
  border: 1px solid #e6e8ea;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: "Pretendard", sans-serif;
  min-width: 900px;
`;

const Thead = styled.thead`
  background-color: #f4f5f9;
`;

const Th = styled.th`
  padding: 12px 16px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  color: #8a949e;
  letter-spacing: -0.1px;
  border-bottom: 1px solid #e6e8ea;
  white-space: nowrap;
`;

const Tbody = styled.tbody``;

const Tr = styled.tr`
  &:hover {
    background-color: rgba(0, 145, 120, 0.03);
  }

  &:not(:last-child) {
    border-bottom: 1px solid #e6e8ea;
  }
`;

const Td = styled.td`
  padding: 12px 16px;
  text-align: center;
  font-size: 14px;
  color: #1e2124;
  letter-spacing: -0.1px;
`;

const StatusBadge = styled.div<{ $status: string }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
  background-color: ${({ $status }) => {
    switch ($status) {
      case "Running":
        return "rgba(0, 145, 120, 0.1)";
      case "Stopped":
        return "rgba(138, 148, 158, 0.1)";
      case "Error":
        return "rgba(255, 87, 87, 0.1)";
      default:
        return "rgba(138, 148, 158, 0.1)";
    }
  }};
  color: ${({ $status }) => {
    switch ($status) {
      case "Running":
        return colors.primary.green;
      case "Stopped":
        return "#8a949e";
      case "Error":
        return "#ff5757";
      default:
        return "#8a949e";
    }
  }};
`;

const ResourceInputWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
`;

const ResourceInput = styled.input<{ $hasError?: boolean }>`
  width: 50px;
  padding: 4px 8px;
  text-align: center;
  border: 1px solid ${({ $hasError }) => ($hasError ? "#ff5757" : "#e6e8ea")};
  border-radius: 4px;
  font-size: 13px;
  color: #1e2124;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: ${({ $hasError }) =>
      $hasError ? "#ff5757" : colors.primary.green};
  }

  &:disabled {
    background-color: #f4f5f9;
    color: #8a949e;
    cursor: not-allowed;
  }

  /* Remove spinner buttons */
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  -moz-appearance: textfield;
`;

const MaxValue = styled.span`
  font-size: 13px;
  color: #8a949e;
  white-space: nowrap;
`;

const PodValue = styled.div`
  font-size: 14px;
  color: #1e2124;
  font-weight: 500;
`;

export interface NodeData {
  id: string;
  status: "Running" | "Stopped" | "Error";
  category: string;
  name: string;
  cpu: {
    value: number;
    max: number;
  };
  memory: {
    value: number;
    max: number;
  };
  gpu: {
    value: number;
    max: number;
  };
  pod: number;
}

interface ResourceSettingProps {
  nodeData: NodeData[];
  onNodeDataChange?: (updatedData: NodeData[]) => void;
}

export default function ResourceSetting({
  nodeData,
  onNodeDataChange,
}: ResourceSettingProps) {
  const [localData, setLocalData] = useState<NodeData[]>(nodeData);
  
  // 입력 중인 문자열 값을 별도로 관리
  const [inputValues, setInputValues] = useState<{
    [nodeId: string]: {
      cpu?: string;
      memory?: string;
      gpu?: string;
      pod?: string;
    };
  }>({});

  // Props가 변경되면 로컬 state 업데이트
  useEffect(() => {
    setLocalData(nodeData);
    // 입력값 초기화
    setInputValues({});
  }, [nodeData]);

  // 입력 문자열 가져오기
  const getInputValue = (
    nodeId: string,
    resourceType: "cpu" | "memory" | "gpu" | "pod"
  ): string => {
    const node = localData.find((n) => n.id === nodeId);
    if (!node) return "";
    
    // 입력 중인 값이 있으면 그것을 사용
    if (inputValues[nodeId]?.[resourceType] !== undefined) {
      return inputValues[nodeId][resourceType]!;
    }
    
    // 아니면 실제 값 사용
    if (resourceType === "pod") {
      return String(node.pod);
    }
    return String(node[resourceType].value);
  };

  // CPU 값 변경 핸들러 (소수점 2자리까지 허용)
  const handleCpuChange = (nodeId: string, newValue: string) => {
    // 빈 문자열이거나 유효한 소수점 숫자가 아니면 무시
    if (newValue !== "" && !/^\d*\.?\d{0,2}$/.test(newValue)) {
      return;
    }

    // 입력 문자열 저장
    setInputValues((prev) => ({
      ...prev,
      [nodeId]: {
        ...prev[nodeId],
        cpu: newValue,
      },
    }));
  };

  // CPU blur 핸들러 (값 정리)
  const handleCpuBlur = (nodeId: string) => {
    const inputStr = inputValues[nodeId]?.cpu;
    if (inputStr === undefined) return;

    // 빈 문자열이면 0으로
    const numValue = inputStr === "" || inputStr === "." ? 0 : parseFloat(inputStr);
    
    const updatedData = localData.map((node) => {
      if (node.id === nodeId) {
        const maxValue = node.cpu.max;
        const validValue = Math.min(numValue, maxValue);
        
        return {
          ...node,
          cpu: {
            ...node.cpu,
            value: validValue,
          },
        };
      }
      return node;
    });

    setLocalData(updatedData);
    onNodeDataChange?.(updatedData);
    
    // 입력값 초기화 (정리된 값으로 표시)
    setInputValues((prev) => {
      const newValues = { ...prev };
      if (newValues[nodeId]) {
        delete newValues[nodeId].cpu;
      }
      return newValues;
    });
  };

  // Memory/GPU 리소스 값 변경 핸들러 (정수만)
  const handleResourceChange = (
    nodeId: string,
    resourceType: "memory" | "gpu",
    newValue: string
  ) => {
    // 빈 문자열이거나 정수가 아니면 무시 (소수점 차단)
    if (newValue !== "" && !/^\d+$/.test(newValue)) {
      return;
    }

    // 입력 문자열 저장
    setInputValues((prev) => ({
      ...prev,
      [nodeId]: {
        ...prev[nodeId],
        [resourceType]: newValue,
      },
    }));
  };

  // Memory/GPU blur 핸들러
  const handleResourceBlur = (
    nodeId: string,
    resourceType: "memory" | "gpu"
  ) => {
    const inputStr = inputValues[nodeId]?.[resourceType];
    if (inputStr === undefined) return;

    // 빈 문자열이면 0으로
    const numValue = inputStr === "" ? 0 : parseInt(inputStr, 10);
    
    const updatedData = localData.map((node) => {
      if (node.id === nodeId) {
        const maxValue = node[resourceType].max;
        const validValue = Math.min(numValue, maxValue);
        
        return {
          ...node,
          [resourceType]: {
            ...node[resourceType],
            value: validValue,
          },
        };
      }
      return node;
    });

    setLocalData(updatedData);
    onNodeDataChange?.(updatedData);
    
    // 입력값 초기화 (정리된 값으로 표시)
    setInputValues((prev) => {
      const newValues = { ...prev };
      if (newValues[nodeId]) {
        delete newValues[nodeId][resourceType];
      }
      return newValues;
    });
  };

  // Pod 값 변경 핸들러
  const handlePodChange = (nodeId: string, newValue: string) => {
    // 빈 문자열이거나 정수가 아니면 무시 (소수점 차단)
    if (newValue !== "" && !/^\d+$/.test(newValue)) {
      return;
    }

    // 입력 문자열 저장
    setInputValues((prev) => ({
      ...prev,
      [nodeId]: {
        ...prev[nodeId],
        pod: newValue,
      },
    }));
  };

  // Pod blur 핸들러
  const handlePodBlur = (nodeId: string) => {
    const inputStr = inputValues[nodeId]?.pod;
    if (inputStr === undefined) return;

    // 빈 문자열이면 0으로
    const numValue = inputStr === "" ? 0 : parseInt(inputStr, 10);
    
    const updatedData = localData.map((node) => {
      if (node.id === nodeId) {
        return {
          ...node,
          pod: numValue,
        };
      }
      return node;
    });

    setLocalData(updatedData);
    onNodeDataChange?.(updatedData);
    
    // 입력값 초기화 (정리된 값으로 표시)
    setInputValues((prev) => {
      const newValues = { ...prev };
      if (newValues[nodeId]) {
        delete newValues[nodeId].pod;
      }
      return newValues;
    });
  };

  // 입력값이 max를 초과하는지 확인
  const isValueExceedingMax = (
    nodeId: string,
    resourceType: "cpu" | "memory" | "gpu"
  ): boolean => {
    const node = localData.find((n) => n.id === nodeId);
    if (!node) return false;
    return node[resourceType].value > node[resourceType].max;
  };

  return (
    <TableWrapper>
      <Table>
        <Thead>
          <tr>
            <Th>노드명</Th>
            <Th>CPU</Th>
            <Th>Memory (MB)</Th>
            <Th>GPU</Th>
            <Th>Pod</Th>
          </tr>
        </Thead>
        <Tbody>
          {localData.map((node) => (
            <Tr key={node.id}>
              <Td>
                <Txt variant="body.small" weight="semibold">
                  {node.name}
                </Txt>
              </Td>
              <Td>
                <ResourceInputWrapper>
                  <ResourceInput
                    type="number"
                    step="0.01"
                    value={getInputValue(node.id, "cpu")}
                    onChange={(e) => handleCpuChange(node.id, e.target.value)}
                    onBlur={() => handleCpuBlur(node.id)}
                    min={0}
                    max={node.cpu.max}
                    $hasError={isValueExceedingMax(node.id, "cpu")}
                  />
                  <MaxValue>/ {node.cpu.max}</MaxValue>
                </ResourceInputWrapper>
              </Td>
              <Td>
                <ResourceInputWrapper>
                  <ResourceInput
                    type="number"
                    step="1"
                    value={getInputValue(node.id, "memory")}
                    onChange={(e) =>
                      handleResourceChange(node.id, "memory", e.target.value)
                    }
                    onBlur={() => handleResourceBlur(node.id, "memory")}
                    onKeyDown={(e) => {
                      // 소수점, e, +, - 입력 차단
                      if (e.key === "." || e.key === "e" || e.key === "E" || e.key === "+" || e.key === "-") {
                        e.preventDefault();
                      }
                    }}
                    min={0}
                    max={node.memory.max}
                    $hasError={isValueExceedingMax(node.id, "memory")}
                  />
                  <MaxValue>/ {node.memory.max}</MaxValue>
                </ResourceInputWrapper>
              </Td>
              <Td>
                <ResourceInputWrapper>
                  <ResourceInput
                    type="number"
                    step="1"
                    value={getInputValue(node.id, "gpu")}
                    onChange={(e) =>
                      handleResourceChange(node.id, "gpu", e.target.value)
                    }
                    onBlur={() => handleResourceBlur(node.id, "gpu")}
                    onKeyDown={(e) => {
                      // 소수점, e, +, - 입력 차단
                      if (e.key === "." || e.key === "e" || e.key === "E" || e.key === "+" || e.key === "-") {
                        e.preventDefault();
                      }
                    }}
                    min={0}
                    max={node.gpu.max}
                    $hasError={isValueExceedingMax(node.id, "gpu")}
                  />
                  <MaxValue>/ {node.gpu.max}</MaxValue>
                </ResourceInputWrapper>
              </Td>
              <Td>
                <ResourceInput
                  type="number"
                  step="1"
                  value={getInputValue(node.id, "pod")}
                  onChange={(e) => handlePodChange(node.id, e.target.value)}
                  onBlur={() => handlePodBlur(node.id)}
                  onKeyDown={(e) => {
                    // 소수점, e, +, - 입력 차단
                    if (e.key === "." || e.key === "e" || e.key === "E" || e.key === "+" || e.key === "-") {
                      e.preventDefault();
                    }
                  }}
                  min={0}
                />
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableWrapper>
  );
}