import { X, Terminal } from "lucide-react";
import Draggable from "react-draggable";
import { Resizable } from "re-resizable";
import {
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  CloseButton,
  ModalBody,
  StatusBar,
  StatusIndicator,
  ResizeHandle,
} from "./styles";
import { LogModalProps } from "./types";
import Log from "./Log";
import { useState, useRef } from "react";

export default function LogModal({
  isOpen,
  onClose,
  socketUrl,
  repositoryName,
}: LogModalProps) {
  const [size, setSize] = useState({
    width: 1000,
    height: 600,
  });
  const [isConnected, setIsConnected] = useState(false);
  const [totalLogs, setTotalLogs] = useState(0);
  const [filteredLogs, setFilteredLogs] = useState(0);
  const nodeRef = useRef(null);

  if (!isOpen) return null;

  const handleStatusChange = (
    connected: boolean,
    total: number,
    filtered: number,
  ) => {
    setIsConnected(connected);
    setTotalLogs(total);
    setFilteredLogs(filtered);
  };

  return (
    <ModalOverlay>
      <Draggable
        handle=".drag-handle"
        nodeRef={nodeRef}
        bounds="parent"
      >
        <div ref={nodeRef} style={{ display: "inline-block" }}>
          <Resizable
            size={{ width: size.width, height: size.height }}
            onResizeStop={(e, direction, ref, d) => {
              setSize({
                width: size.width + d.width,
                height: size.height + d.height,
              });
            }}
            minWidth={500}
            minHeight={350}
            maxWidth={1600}
            maxHeight={1000}
            enable={{
              top: true,
              right: true,
              bottom: true,
              left: true,
              topRight: true,
              bottomRight: true,
              bottomLeft: true,
              topLeft: true,
            }}
            handleComponent={{
              bottomRight: <ResizeHandle />,
            }}
            handleStyles={{
              right: {
                width: "10px",
                right: "0",
                cursor: "ew-resize",
                background: "transparent",
              },
              bottom: {
                height: "10px",
                bottom: "0",
                cursor: "ns-resize",
                background: "transparent",
              },
              left: {
                width: "10px",
                left: "0",
                cursor: "ew-resize",
                background: "transparent",
              },
              top: {
                height: "10px",
                top: "0",
                cursor: "ns-resize",
                background: "transparent",
              },
              bottomLeft: {
                width: "20px",
                height: "20px",
                bottom: "0",
                left: "0",
                cursor: "nesw-resize",
                background: "transparent",
              },
              topRight: {
                width: "20px",
                height: "20px",
                top: "0",
                right: "0",
                cursor: "nesw-resize",
                background: "transparent",
              },
              topLeft: {
                width: "20px",
                height: "20px",
                top: "0",
                left: "0",
                cursor: "nwse-resize",
                background: "transparent",
              },
            }}
            style={{
              position: "relative",
            }}
          >
            <ModalContainer>
              <ModalHeader className="drag-handle">
                <ModalTitle>
                  <Terminal size={14} />
                  {repositoryName
                    ? `${repositoryName} - Logs`
                    : "Repository Logs"}
                </ModalTitle>
                <CloseButton onClick={onClose} title="Close">
                  <X />
                </CloseButton>
              </ModalHeader>
              <ModalBody>
                <Log
                  socketUrl={socketUrl}
                  onStatusChange={handleStatusChange}
                />
              </ModalBody>
              <StatusBar>
                <StatusIndicator $connected={isConnected}>
                  {isConnected ? "Connected" : "Disconnected"}
                </StatusIndicator>
                <span>
                  {filteredLogs} / {totalLogs} logs
                </span>
              </StatusBar>
            </ModalContainer>
          </Resizable>
        </div>
      </Draggable>
    </ModalOverlay>
  );
}