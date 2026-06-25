/**
 * 날짜 유틸리티 함수 모음
 */

/**
 * ISO 날짜 문자열을 상대적인 시간 텍스트로 변환
 * @param dateString - ISO 형식의 날짜 문자열 (예: "2025-10-29T08:57:14")
 * @param action - 액션 타입 ('수정' 또는 '생성')
 * @returns 상대적인 시간을 나타내는 텍스트 (예: "3분 전 수정", "2시간 전 생성")
 */
export const getRelativeTimeText = (
  dateString: string,
  action: '수정' | '생성'
): string => {
  const now = new Date();
  const targetDate = new Date(dateString);

  // 유효하지 않은 날짜 처리
  if (isNaN(targetDate.getTime())) {
    return `알 수 없음`;
  }

  const diffInMs = now.getTime() - targetDate.getTime();
  const diffInSeconds = Math.floor(diffInMs / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInMonths = Math.floor(diffInDays / 30);
  const diffInYears = Math.floor(diffInDays / 365);

  // 미래 날짜 처리
  if (diffInMs < 0) {
    return formatDate(targetDate);
  }

  // 1분 미만
  if (diffInMinutes < 1) {
    return `방금 전 ${action}`;
  }

  // 1시간 미만
  if (diffInMinutes < 60) {
    return `${diffInMinutes}분 전 ${action}`;
  }

  // 1일 미만
  if (diffInHours < 24) {
    return `${diffInHours}시간 전 ${action}`;
  }

  // 1주 미만
  if (diffInDays < 7) {
    return `${diffInDays}일 전 ${action}`;
  }

  // 1개월 미만
  if (diffInDays < 30) {
    const weeks = Math.floor(diffInDays / 7);
    return `${weeks}주 전 ${action}`;
  }

  // 1년 미만
  if (diffInMonths < 12) {
    return `${diffInMonths}개월 전 ${action}`;
  }

  // 1년 이상
  if (diffInYears < 2) {
    return `1년 전 ${action}`;
  }

  // 그 이상은 실제 날짜 표시
  return formatDate(targetDate);
};

/**
 * 날짜를 YYYY.MM.DD 형식으로 포맷팅
 * @param date - Date 객체
 * @returns 포맷팅된 날짜 문자열 (예: "2025.10.29")
 */
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
};

/**
 * 날짜를 YYYY.MM.DD HH:mm 형식으로 포맷팅
 * @param date - Date 객체
 * @returns 포맷팅된 날짜 시간 문자열 (예: "2025.10.29 14:30")
 */
export const formatDateTime = (date: Date): string => {
  const dateStr = formatDate(date);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${dateStr} ${hours}:${minutes}`;
};

/**
 * ISO 날짜 문자열을 포맷팅된 날짜로 변환
 * @param dateString - ISO 형식의 날짜 문자열
 * @returns 포맷팅된 날짜 문자열
 */
export const formatDateString = (dateString: string): string => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return '알 수 없음';
  }
  return formatDate(date);
};

/**
 * ISO 날짜 문자열을 포맷팅된 날짜 시간으로 변환
 * @param dateString - ISO 형식의 날짜 문자열
 * @returns 포맷팅된 날짜 시간 문자열
 */
export const formatDateTimeString = (dateString: string): string => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return '알 수 없음';
  }
  return formatDateTime(date);
};
