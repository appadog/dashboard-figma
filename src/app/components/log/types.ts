export type LogLevel = "info" | "error" | "warning" | "debug";

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  message: string;
  pod_name?: string;
  service?: string;
}

export interface LogFilter {
  levels: LogLevel[];
  searchQuery: string;
}

export interface LogModalProps {
  isOpen: boolean;
  onClose: () => void;
  socketUrl: string;
  repositoryName?: string;
}
