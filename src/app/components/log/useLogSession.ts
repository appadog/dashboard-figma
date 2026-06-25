import { useEffect, useRef, useState, useCallback } from 'react';
import { LogEntry, LogLevel } from './types';

interface UseLogSessionProps {
  socketUrl: string;
  onStatusChange?: (connected: boolean, totalLogs: number) => void;
}

export const useLogSession = ({
  socketUrl,
  onStatusChange,
}: UseLogSessionProps) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = 5;

  // 시스템 로그 추가 헬퍼
  const addSystemLog = useCallback((level: LogLevel, message: string) => {
    const systemLog: LogEntry = {
      id: `log-${Date.now()}-${Math.random()}`,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      level,
      message,
    };
    setLogs((prev) => [...prev, systemLog]);
  }, []);

  // WebSocket 연결
  const connect = useCallback(() => {
    // 기존 연결 종료
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.close();
    }

    try {
      const ws = new WebSocket(socketUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log("WebSocket connected");
        setIsConnected(true);
        reconnectAttemptsRef.current = 0;
        addSystemLog('info', '✅ 로그 서버에 연결되었습니다.');
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          // 로그 형식 파싱
          // 백엔드에서 오는 형식: { timestamp, level, message, pod_name?, service?, ... }
          const newLog: LogEntry = {
            id: `log-${Date.now()}-${Math.random()}`,
            timestamp: data.timestamp || new Date().toLocaleTimeString("en-US", {
              hour12: false,
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
            level: (data.level?.toLowerCase() || "info") as LogLevel,
            message: data.message || data.msg || event.data,
            pod_name: data.pod_name || data.podName,
            service: data.service || data.serviceName,
          };

          setLogs((prev) => [...prev, newLog]);
        } catch (error) {
          // JSON 파싱 실패 시 원본 텍스트를 info 로그로 처리
          const newLog: LogEntry = {
            id: `log-${Date.now()}-${Math.random()}`,
            timestamp: new Date().toLocaleTimeString("en-US", {
              hour12: false,
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
            level: "info",
            message: event.data,
          };
          setLogs((prev) => [...prev, newLog]);
        }
      };

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
        setIsConnected(false);
        addSystemLog('error', '❌ 로그 서버 연결 오류가 발생했습니다.');
      };

      ws.onclose = () => {
        console.log("WebSocket disconnected");
        setIsConnected(false);

        // 자동 재연결 시도
        if (reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current++;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 30000);
          console.log(`Reconnecting in ${delay}ms... (attempt ${reconnectAttemptsRef.current}/${maxReconnectAttempts})`);
          
          addSystemLog(
            'warning',
            `🔄 연결이 끊어졌습니다. ${delay / 1000}초 후 재연결을 시도합니다... (${reconnectAttemptsRef.current}/${maxReconnectAttempts})`
          );

          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, delay);
        } else {
          console.log("Max reconnection attempts reached");
          addSystemLog(
            'error',
            `❌ 최대 재연결 횟수(${maxReconnectAttempts}회)에 도달했습니다. 연결을 확인해주세요.`
          );
        }
      };
    } catch (error) {
      console.error("Failed to create WebSocket:", error);
      setIsConnected(false);
      addSystemLog('error', '❌ WebSocket 생성에 실패했습니다.');
    }
  }, [socketUrl, addSystemLog]);

  // WebSocket 연결 종료
  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsConnected(false);
    reconnectAttemptsRef.current = 0;
    addSystemLog('info', '🔌 로그 서버 연결이 종료되었습니다.');
  }, [addSystemLog]);

  // 로그 클리어
  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  // 상태 변경 알림
  useEffect(() => {
    if (onStatusChange) {
      onStatusChange(isConnected, logs.length);
    }
  }, [isConnected, logs.length, onStatusChange]);

  // ✅ 최초 연결 (단 한 번만)
  useEffect(() => {
    connect();

    // Cleanup
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
      console.log("WebSocket cleanup completed");
    };
  }, [connect]);

  return {
    logs,
    isConnected,
    connect,
    disconnect,
    clearLogs,
  };
};
