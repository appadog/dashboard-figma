import styled from "styled-components";
import { X, LineChart, BarChart3 } from "lucide-react";
import { useEffect } from "react";
import { getStatus } from "@/app/utils/resourceUtils";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
`;

const ModalContainer = styled.div`
  background-color: #ffffff;
  border-radius: 16px;
  width: 90vw;
  max-width: 1200px;
  height: 80vh;
  max-height: 800px;
  display: flex;
  flex-direction: column;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
`;

const ModalTitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ModalActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ToggleButton = styled.button`
  background: none;
  border: 1px solid #d1d5db;
  cursor: pointer;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    border-color: #009178;
    background-color: #f0fdf4;
    color: #009178;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const ModalTitle = styled.h3`
  margin: 0;
  color: #111827;
  font-size: 18px;
  font-weight: 600;
`;

const AverageValue = styled.span<{
  $status: "safe" | "warning" | "danger";
}>`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => {
    switch (props.$status) {
      case "safe":
        return "#10b981"; // 초록색
      case "warning":
        return "#f59e0b"; // 주황색
      case "danger":
        return "#ef4444"; // 빨간색
      default:
        return "#6a737d";
    }
  }};
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    background-color: #f3f4f6;
    color: #111827;
  }
`;

const ModalBody = styled.div`
  flex: 1;
  padding: 24px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface ChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  average?: number; // 평균값 옵션
  showAverage?: boolean; // 평균값 표시 여부
  graphType?: "line" | "bar"; // 그래프 타입
  enableToggle?: boolean; // 토글 버튼 활성화 여부
  onToggleType?: () => void; // 타입 토글 핸들러
}

export default function ChartModal({
  isOpen,
  onClose,
  title,
  children,
  average,
  showAverage = true,
  graphType,
  enableToggle = false,
  onToggleType,
}: ChartModalProps) {
  const averageStatus =
    average !== undefined ? getStatus(average) : "safe";

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <ModalOverlay onClick={handleOverlayClick}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitleWrapper>
            <ModalTitle>{title}</ModalTitle>
            {showAverage && average !== undefined && (
              <AverageValue $status={averageStatus}>
                AVG: {average.toFixed(3)}
              </AverageValue>
            )}
          </ModalTitleWrapper>
          <ModalActions>
            {enableToggle && onToggleType && (
              <ToggleButton
                onClick={onToggleType}
                title="Toggle chart type"
              >
                {graphType === "line" ? (
                  <BarChart3 />
                ) : (
                  <LineChart />
                )}
              </ToggleButton>
            )}
            <CloseButton onClick={onClose}>
              <X size={20} />
            </CloseButton>
          </ModalActions>
        </ModalHeader>
        <ModalBody>{children}</ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
}