import { useState, useEffect } from "react";
import styled from "styled-components";
import { X } from "lucide-react";
import { colors } from "../../styles/theme";
import { Txt } from "../typography/Text";
import ResourceSetting, { NodeData } from "./ResourceSetting";

const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${({ $isOpen }) => ($isOpen ? "flex" : "none")};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 1200px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
  overflow: hidden;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 32px;
  border-bottom: 1px solid #e6e8ea;
`;

const ModalTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  color: #8a949e;
  transition: all 0.2s;

  &:hover {
    background-color: rgba(0, 145, 120, 0.1);
    color: ${colors.primary.green};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const ModalBody = styled.div`
  padding: 32px;
  overflow-y: auto;
  flex: 1;
`;

const ModalFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px 32px;
  border-top: 1px solid #e6e8ea;
`;

const Button = styled.button<{ $variant?: "primary" | "secondary" }>`
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  outline: none;

  ${({ $variant }) =>
    $variant === "primary"
      ? `
    background-color: #009178;
    color: white;
    &:hover {
      background-color: #007d68;
    }
  `
      : `
    background-color: #f4f5f9;
    color: #1e2124;
    &:hover {
      background-color: #e6e8ea;
    }
  `}

  &:active {
    transform: scale(0.98);
  }
`;

const InfoText = styled.div`
  margin-bottom: 20px;
  padding: 12px 16px;
  background-color: rgba(0, 145, 120, 0.05);
  border-left: 3px solid ${colors.primary.green};
  border-radius: 6px;
`;

interface ResourceSettingModalProps {
  isOpen: boolean;
  onClose: () => void;
  nodeData: NodeData[];
  onSave?: (updatedData: NodeData[]) => void;
}

export default function ResourceSettingModal({
  isOpen,
  onClose,
  nodeData,
  onSave,
}: ResourceSettingModalProps) {
  const [localNodeData, setLocalNodeData] =
    useState<NodeData[]>(nodeData);

  // Props가 변경되면 로컬 state 업데이트
  useEffect(() => {
    setLocalNodeData(nodeData);
  }, [nodeData, isOpen]);

  const handleSave = () => {
    onSave?.(localNodeData);
    onClose();
  };

  const handleCancel = () => {
    // 변경사항 취소하고 원래 데이터로 복구
    setLocalNodeData(nodeData);
    onClose();
  };

  const handleNodeDataChange = (updatedData: NodeData[]) => {
    setLocalNodeData(updatedData);
  };

  // Overlay 클릭 시 닫기
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  return (
    <Overlay $isOpen={isOpen} onClick={handleOverlayClick}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>
            <Txt variant="heading.medium" weight="bold">
              노드별 리소스 설정
            </Txt>
          </ModalTitle>
          <CloseButton onClick={handleCancel}>
            <X />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <InfoText>
            <Txt variant="body.small" color="#1e2124">
              각 노드의 CPU, Memory, GPU 리소스를 설정하세요. Value는 Max
              값을 초과할 수 없습니다.
            </Txt>
          </InfoText>

          <ResourceSetting
            nodeData={localNodeData}
            onNodeDataChange={handleNodeDataChange}
          />
        </ModalBody>

        <ModalFooter>
          <Button $variant="secondary" onClick={handleCancel}>
            취소
          </Button>
          <Button $variant="primary" onClick={handleSave}>
            저장
          </Button>
        </ModalFooter>
      </ModalContainer>
    </Overlay>
  );
}