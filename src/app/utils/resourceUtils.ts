/**
 * 리소스 관련 유틸리티 함수들
 */

/**
 * 사용률에 따른 상태 계산
 * @param percentage - 사용률 (%)
 * @returns "safe" | "warning" | "danger"
 */
export const getStatus = (
  percentage: number,
): "safe" | "warning" | "danger" => {
  if (percentage >= 100) return "danger";
  if (percentage >= 80) return "warning";
  return "safe";
};

/**
 * 숫자 값을 단위에 맞게 포맷팅
 * @param value - 포맷팅할 숫자
 * @param unit - 단위 (GB, TB 등)
 * @returns 포맷팅된 문자열
 */
export const formatValue = (value: number, unit?: string): string => {
  if (unit === "GB" || unit === "TB") {
    return value.toFixed(1);
  }
  return Math.round(value).toString();
};

/**
 * 트렌드 아이콘 가져오기
 * @param trend - "up" | "down" | "stable"
 * @returns Lucide Icon 컴포넌트
 */
export const getTrendIcon = (trend: "up" | "down" | "stable") => {
  // Note: 이 함수는 컴포넌트에서 직접 import하여 사용
  // (아이콘은 React 컴포넌트이므로 직접 export는 ResourceBar에서)
  return trend;
};

/**
 * 상태별 색상 테마
 */
export const STATUS_COLORS = {
  safe: {
    border: "#6ee7b7",
    borderHover: "#10b981",
    background: "#a7f3d0",
    text: "#047857",
    progress: "#10b981",
    progressGradient: "linear-gradient(90deg, #10b981, #059669)",
  },
  warning: {
    border: "#fcd34d",
    borderHover: "#f59e0b",
    background: "#fde68a",
    text: "#b45309",
    progress: "#f59e0b",
    progressGradient: "linear-gradient(90deg, #f59e0b, #d97706)",
  },
  danger: {
    border: "#fca5a5",
    borderHover: "#ef4444",
    background: "#fecaca",
    text: "#b91c1c",
    progress: "#ef4444",
    progressGradient: "linear-gradient(90deg, #ef4444, #dc2626)",
  },
  default: {
    border: "#e5e7eb",
    borderHover: "#9ca3af",
    background: "#e5e7eb",
    text: "#6b7280",
    progress: "#6b7280",
    progressGradient: "#64748b",
  },
} as const;

/**
 * 평균값 계산
 * @param values - 숫자 배열
 * @returns 평균값
 */
export const calculateAverage = (values: number[]): number => {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
};
