import styled from "styled-components";
import { LogLevel } from "./types";

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;

  /* 자식 요소들은 pointer-events 활성화 */
  & > * {
    pointer-events: auto;
  }
`;

export const ModalContainer = styled.div`
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow:
    0 10px 40px rgba(0, 0, 0, 0.3),
    0 0 0 1px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  height: 100%;
  width: 100%;

  /* Resizable handles styling */
  .react-resizable-handle {
    position: absolute;
    background-color: transparent;
  }

  .react-resizable-handle-se {
    bottom: 0;
    right: 0;
    cursor: se-resize;
    width: 20px;
    height: 20px;
  }

  .react-resizable-handle-s {
    bottom: 0;
    left: 0;
    right: 0;
    cursor: s-resize;
    height: 10px;
  }

  .react-resizable-handle-e {
    top: 0;
    right: 0;
    bottom: 0;
    cursor: e-resize;
    width: 10px;
  }

  .react-resizable-handle-n {
    top: 0;
    left: 0;
    right: 0;
    cursor: n-resize;
    height: 10px;
  }

  .react-resizable-handle-w {
    top: 0;
    left: 0;
    bottom: 0;
    cursor: w-resize;
    width: 10px;
  }

  .react-resizable-handle-sw {
    bottom: 0;
    left: 0;
    cursor: sw-resize;
    width: 20px;
    height: 20px;
  }

  .react-resizable-handle-ne {
    top: 0;
    right: 0;
    cursor: ne-resize;
    width: 20px;
    height: 20px;
  }

  .react-resizable-handle-nw {
    top: 0;
    left: 0;
    cursor: nw-resize;
    width: 20px;
    height: 20px;
  }
`;

export const ModalHeader = styled.div`
  padding: 10px 14px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #f9fafb;
  cursor: move;
  user-select: none;
`;

export const ModalTitle = styled.h3`
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.15s;

  &:hover {
    background-color: #e5e7eb;
    color: #1f2937;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

export const ModalBody = styled.div`
  flex: 1;
  padding: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-color: #1e1e1e;
`;

export const ControlBar = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px 10px;
  background: linear-gradient(180deg, #2d2d2d 0%, #262626 100%);
  border-radius: 4px;
  border: 1px solid #3d3d3d;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
`;

export const FilterBar = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex: 1;
  padding-right: 10px;
  border-right: 1px solid #3d3d3d;
`;

export const FilterGroup = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.2);
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid #3a3a3a;
`;

export const FilterLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #a8a8a8;
  white-space: nowrap;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const LevelButton = styled.button<{
  $active: boolean;
  $level: LogLevel;
}>`
  padding: 3px 9px;
  border: 1px solid;
  border-color: ${(props) => {
    if (!props.$active) return "#4a4a4a";
    switch (props.$level) {
      case "info":
        return "#3b82f6";
      case "error":
        return "#ef4444";
      case "warning":
        return "#f59e0b";
      case "debug":
        return "#009178";
      default:
        return "#4a4a4a";
    }
  }};
  background: ${(props) => {
    if (!props.$active)
      return "linear-gradient(180deg, #3a3a3a 0%, #2e2e2e 100%)";
    switch (props.$level) {
      case "info":
        return "linear-gradient(180deg, #3b82f6 0%, #2563eb 100%)";
      case "error":
        return "linear-gradient(180deg, #ef4444 0%, #dc2626 100%)";
      case "warning":
        return "linear-gradient(180deg, #f59e0b 0%, #d97706 100%)";
      case "debug":
        return "linear-gradient(180deg, #009178 0%, #007a65 100%)";
      default:
        return "linear-gradient(180deg, #3a3a3a 0%, #2e2e2e 100%)";
    }
  }};
  color: ${(props) => (props.$active ? "#ffffff" : "#9ca3af")};
  font-size: 10px;
  font-weight: 600;
  border-radius: 3px;
  cursor: pointer;
  transition: all 0.2s;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  box-shadow: ${(props) =>
    props.$active ? "0 1px 3px rgba(0, 0, 0, 0.3)" : "none"};

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
    border-color: ${(props) => {
      switch (props.$level) {
        case "info":
          return "#3b82f6";
        case "error":
          return "#ef4444";
        case "warning":
          return "#f59e0b";
        case "debug":
          return "#009178";
        default:
          return "#6a6a6a";
      }
    }};
  }

  &:active {
    transform: translateY(0);
  }
`;

export const ControlButton = styled.button`
  padding: 5px 10px;
  background: linear-gradient(180deg, #3d3d3d 0%, #323232 100%);
  border: 1px solid #4a4a4a;
  color: #d1d5db;
  font-size: 10px;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);

  &:hover {
    background: linear-gradient(
      180deg,
      #4a4a4a 0%,
      #3d3d3d 100%
    );
    border-color: #5a5a5a;
    color: #ffffff;
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  min-width: 180px;
  padding: 5px 10px;
  border: 1px solid #4a4a4a;
  border-radius: 4px;
  font-size: 11px;
  color: #e5e7eb;
  background: linear-gradient(180deg, #222222 0%, #1a1a1a 100%);
  outline: none;
  transition: all 0.2s;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);

  &:focus {
    border-color: #009178;
    box-shadow:
      0 0 0 2px rgba(0, 145, 120, 0.2),
      inset 0 1px 2px rgba(0, 0, 0, 0.3);
    background: linear-gradient(
      180deg,
      #252525 0%,
      #1d1d1d 100%
    );
  }

  &::placeholder {
    color: #6b7280;
  }
`;

export const LogContainer = styled.div`
  flex: 1;
  background-color: #0d0d0d;
  border-radius: 4px;
  padding: 6px;
  overflow-y: auto;
  font-family:
    "SF Mono", "Consolas", "Monaco", "Courier New", monospace;
  font-size: 11px;
  line-height: 1.5;
  color: #e5e7eb;
  border: 1px solid #2a2a2a;

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 10px;
  }

  &::-webkit-scrollbar-track {
    background: #0a0a0a;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #3a3a3a;
    border-radius: 4px;
    border: 2px solid #0a0a0a;

    &:hover {
      background: #4a4a4a;
    }
  }

  /* react-virtualized List 내부 스크롤바 스타일 */
  .ReactVirtualized__Grid {
    &::-webkit-scrollbar {
      width: 10px;
    }

    &::-webkit-scrollbar-track {
      background: #0a0a0a;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: #3a3a3a;
      border-radius: 4px;
      border: 2px solid #0a0a0a;

      &:hover {
        background: #4a4a4a;
      }
    }
  }
`;

export const LogLine = styled.div<{ $level: LogLevel }>`
  padding: 0px 4px;
  margin-bottom: 0px;
  display: flex;
  gap: 8px;
  font-family: "SF Mono", "Consolas", "Monaco", monospace;

  &:hover {
    background-color: rgba(255, 255, 255, 0.02);
  }
`;

export const LogTimestamp = styled.span`
  color: #6b7280;
  flex-shrink: 0;
  min-width: 75px;
  font-size: 10px;
`;

export const LogLevelBadge = styled.span<{ $level: LogLevel }>`
  color: ${(props) => {
    switch (props.$level) {
      case "info":
        return "#60a5fa";
      case "error":
        return "#f87171";
      case "warning":
        return "#fbbf24";
      case "debug":
        return "#00d4aa";
      default:
        return "#9ca3af";
    }
  }};
  font-weight: 600;
  text-transform: uppercase;
  flex-shrink: 0;
  min-width: 48px;
  font-size: 9px;
`;

export const LogMessage = styled.span<{ $level: LogLevel }>`
  color: ${(props) => {
    switch (props.$level) {
      case "error":
        return "#fca5a5";
      case "warning":
        return "#fcd34d";
      default:
        return "#d1d5db";
    }
  }};
  word-break: break-all;
  flex: 1;
  font-size: 11px;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #6b7280;
  gap: 8px;

  svg {
    width: 36px;
    height: 36px;
    opacity: 0.4;
  }

  p {
    margin: 0;
    font-size: 12px;
  }
`;

export const StatusBar = styled.div`
  padding: 5px 8px;
  background-color: #f9fafb;
  border-radius: 0 0 8px 8px;
  border-top: 1px solid #e5e7eb;
  font-size: 10px;
  color: #6b7280;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const StatusIndicator = styled.div<{
  $connected: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 500;
  font-size: 10px;

  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: ${(props) =>
      props.$connected ? "#10b981" : "#ef4444"};
    box-shadow: 0 0 8px
      ${(props) =>
        props.$connected
          ? "rgba(16, 185, 129, 0.5)"
          : "rgba(239, 68, 68, 0.5)"};
  }
`;

export const ResizeHandle = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 20px;
  height: 20px;
  cursor: nwse-resize;
  z-index: 10;

  &::before {
    content: "";
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 12px;
    height: 12px;
    border-right: 2px solid #d1d5db;
    border-bottom: 2px solid #d1d5db;
    border-radius: 0 0 4px 0;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 6px;
    right: 6px;
    width: 6px;
    height: 6px;
    border-right: 2px solid #d1d5db;
    border-bottom: 2px solid #d1d5db;
  }
`;