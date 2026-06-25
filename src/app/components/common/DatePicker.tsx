import { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  ChevronDown,
  Check,
} from "lucide-react";

const Container = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
  max-width: 300px;
`;

const InputGroup = styled.div<{ $hasError?: boolean }>`
  width: 300px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: #f9fafb;
  border: 1px solid
    ${(props) =>
      props.$hasError ? "#EF4444" : "rgba(0, 0, 0, 0.08)"};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #009178;
    background-color: #ffffff;
  }

  &:focus-within {
    border-color: #009178;
    background-color: #ffffff;
  }
`;

const InputWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`;

const DateInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 2px;
  background-color: transparent;
  border: none;
  font-size: 13px;
  color: #1f2937;
  outline: none;
  cursor: pointer;

  &::placeholder {
    color: #9ca3af;
  }

  &::-webkit-calendar-picker-indicator {
    display: none;
  }
`;

const Separator = styled.span`
  color: #9ca3af;
  font-size: 14px;
  user-select: none;
  flex-shrink: 0;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  color: #6b7280;
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }
`;

const CalendarPopup = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow:
    0 -2px 4px 0 rgba(0, 0, 0, 0.04),
    2px 4px 12px 0 rgba(0, 0, 0, 0.12);
  z-index: 1000;
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  width: 312px;
  overflow: hidden;
`;

const CalendarTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px 8px 16px;
  background-color: #f4f5f9;
`;

const TitleText = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #1e2124;
  margin: 0;
`;

const CloseButton = styled.button`
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  border: none;
  cursor: pointer;
  color: #6b7280;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
    color: #1f2937;
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const CalendarBody = styled.div`
  padding: 12px 16px;
  background-color: #ffffff;
`;

const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const NavButton = styled.button`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  border: 1px solid #e0e0e0;
  border-radius: 50%;
  cursor: pointer;
  color: #6b7280;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    background-color: #f9fafb;
    border-color: #009178;
    color: #009178;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const MonthYearSelectors = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  flex: 1;
  justify-content: center;
`;

const SelectorButton = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 4px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  color: #1e2124;
  background-color: transparent;
  cursor: pointer;
  outline: none;
  transition: all 0.2s;

  &:hover {
    background-color: #f3f4f6;
  }

  svg {
    width: 14px;
    height: 14px;
    color: #6b7280;
  }
`;

const SelectorDropdown = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 4px;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-height: 200px;
  overflow-y: auto;
  z-index: 100;
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  min-width: 100px;
`;

const SelectorOption = styled.button<{ $isSelected?: boolean }>`
  width: 100%;
  padding: 8px 12px;
  text-align: left;
  background-color: ${(props) =>
    props.$isSelected ? "#F0FDF9" : "#FFFFFF"};
  border: none;
  font-size: 12px;
  color: ${(props) =>
    props.$isSelected ? "#009178" : "#374151"};
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: ${(props) =>
    props.$isSelected ? "600" : "400"};

  &:hover {
    background-color: #f9fafb;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const WeekDays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  // gap: 4px;
  margin-bottom: 2px;
`;

const WeekDay = styled.div<{
  $isSunday?: boolean;
  $isSaturday?: boolean;
}>`
  width: 40px;
  height: 36px;
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: ${(props) => {
    if (props.$isSunday) return "#EF4444";
    if (props.$isSaturday) return "#3B82F6";
    return "#6B7280";
  }};
  padding: 8px 0;
`;

const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  // gap: 4px;
  row-gap: 4px;
`;

const DayCell = styled.button<{
  $isToday?: boolean;
  $isSelected?: boolean;
  $isInRange?: boolean;
  $isStart?: boolean;
  $isEnd?: boolean;
  $isOtherMonth?: boolean;
  $isDisabled?: boolean;
  $isSunday?: boolean;
  $isSaturday?: boolean;
  $hasBoth?: boolean;
}>`
  position: relative;
  width: ${(props) => {
    if (props.$isInRange || props.$isStart || props.$isEnd)
      return "40px";
    if (props.$isToday) return "36px";
    return "36px";
  }};
  margin-left: ${(props) => {
    if (props.$isInRange || props.$isStart || props.$isEnd)
      return "0";
    if (props.$isToday) return "2px";
    return "2px";
  }};
  margin-right: ${(props) => {
    if (props.$isInRange || props.$isStart || props.$isEnd)
      return "0";
    if (props.$isToday) return "2px";
    return "2px";
  }};
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: ${(props) => {
    if (props.$isDisabled) return "#D1D5DB";
    if (props.$isStart || props.$isEnd) return "#FFFFFF";
    if (props.$isOtherMonth) return "#D1D5DB";
    if (props.$isToday) return "#009178";
    if (props.$isSunday) return "#EF4444";
    if (props.$isSaturday) return "#3B82F6";
    return "#374151";
  }};
  border: none;
  border-radius: 50%;
  font-size: 12px;
  font-weight: ${(props) =>
    props.$isToday || props.$isStart || props.$isEnd
      ? "600"
      : "500"};
  cursor: ${(props) =>
    props.$isDisabled ? "not-allowed" : "pointer"};

  pointer-events: ${(props) =>
    props.$isDisabled ? "none" : "auto"};

  /* 범위 내 회색 배경 - 전체 */
  ${(props) =>
    props.$isInRange &&
    `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #F4F5F9;
      z-index: 0;
    }
  `}

  /* 시작일 - 오른쪽 절반만 회색 */
  ${(props) =>
    props.$isStart &&
    !props.$isEnd &&
    props.$hasBoth &&
    `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      right: 0;
      bottom: 0;
      background-color: #F4F5F9;
      z-index: 0;
    }
  `}

  /* 종료일 - 왼쪽 절반만 회색 */
  ${(props) =>
    props.$isEnd &&
    !props.$isStart &&
    props.$hasBoth &&
    `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 50%;
      bottom: 0;
      background-color: #F4F5F9;
      z-index: 0;
    }
  `}

  /* 시작일/종료일 원형 배경 */
  ${(props) =>
    (props.$isStart || props.$isEnd) &&
    `
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 32px;
      height: 32px;
      background-color: #009178;
      border-radius: 50%;
      z-index: 0;
    }
  `}

  /* 오늘 날짜 배경 */
  ${(props) =>
    props.$isToday &&
    !props.$isStart &&
    !props.$isEnd &&
    `
    background-color: #EDFFFC;
  `}

  /* 오늘 날짜에 초록색 점 표시 */
  ${(props) =>
    props.$isToday &&
    `
    span {
      position: relative;
      z-index: 1;
      
      &::after {
        content: '';
        position: absolute;
        top: -4px;
        right: 4px;
        width: 4px;
        height: 4px;
        background-color: ${props.$isStart || props.$isEnd ? "#FFFFFF" : "#009178"};
        border-radius: 50%;
      }
    }
  `}

  /* 텍스트를 원형 위로 */
  span {
    position: relative;
    z-index: 1;
  }

  &:hover:not(:disabled) {
    ${(props) => {
      if (props.$isStart || props.$isEnd) {
        return `
          &::after {
            background-color: #007d66;
          }
        `;
      }
      return `background-color: #F3F4F6;`;
    }}
  }
`;

const CalendarFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background-color: #ffffff;
  border-top: 1px solid #e0e0e0;
`;

const DateInputsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  border-top: 1px solid #e0e0e0;
  padding-top: 12px;
  margin-top: 12px;
`;

const DateInputBox = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  height: 32px;
  background-color: #ffffff;
  border: 1px solid #b1b8be;
  border-radius: 4px;
  min-width: 0;
  flex: 1;

  svg {
    width: 12px;
    height: 12px;
    color: ##6d7882;
    flex-shrink: 0;
  }
`;

const DateInputField = styled.input`
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  font-size: 12px;
  color: #374151;
  outline: none;
  font-weight: 500;

  &::placeholder {
    color: ##6d7882;
  }

  &::-webkit-calendar-picker-indicator {
    display: none;
  }
`;

const DateSeparator = styled.span`
  color: #8a949e;
  font-size: 12px;
  user-select: none;
  flex-shrink: 0;
  padding: 0 4px;
`;

const ClearDateButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  border: none;
  cursor: pointer;
  color: #9ca3af;
  padding: 2px;
  border-radius: 4px;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    color: #ef4444;
    background-color: #fef2f2;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

const FooterButtons = styled.div`
  display: flex;
  gap: 4px;
  justify-content: flex-end;
  padding: 12px 16px;
  background-color: #f4f5f9;
`;

const ResetButton = styled.button`
  padding: 6px 14px;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #f9fafb;
    border-color: #d1d5db;
  }
`;

const ConfirmButton = styled.button`
  padding: 6px 14px;
  background-color: #009178;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #007d66;
  }
`;

const Title = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 8px;
`;

export interface DatePickerProps {
  mode?: "single" | "range";
  title?: string;
  placeholder?: string;
  startPlaceholder?: string;
  endPlaceholder?: string;
  value?: Date | null;
  startDate?: Date | null;
  endDate?: Date | null;
  onChange?: (date: Date | null) => void;
  onRangeChange?: (
    startDate: Date | null,
    endDate: Date | null,
  ) => void;
  minDate?: Date;
  maxDate?: Date;
}

export default function DatePicker({
  mode = "single",
  title,
  placeholder = "YYYY-MM-DD",
  startPlaceholder = "시작일",
  endPlaceholder = "종료일",
  value,
  startDate,
  endDate,
  onChange,
  onRangeChange,
  minDate,
  maxDate,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    value || null,
  );
  const [rangeStart, setRangeStart] = useState<Date | null>(
    startDate || null,
  );
  const [rangeEnd, setRangeEnd] = useState<Date | null>(
    endDate || null,
  );
  const [tempRangeStart, setTempRangeStart] =
    useState<Date | null>(null);
  const [isYearOpen, setIsYearOpen] = useState(false);
  const [isMonthOpen, setIsMonthOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const monthRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
      if (
        yearRef.current &&
        !yearRef.current.contains(event.target as Node)
      ) {
        setIsYearOpen(false);
      }
      if (
        monthRef.current &&
        !monthRef.current.contains(event.target as Node)
      ) {
        setIsMonthOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, []);

  const formatDate = (date: Date | null) => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const formatDateDisplay = (date: Date | null) => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}.${month}.${day}`;
  };

  const parseDate = (dateString: string): Date | null => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date;
  };

  const isSameDay = (
    date1: Date | null,
    date2: Date | null,
  ) => {
    if (!date1 || !date2) return false;
    return date1.toDateString() === date2.toDateString();
  };

  const isInRange = (
    date: Date,
    start: Date | null,
    end: Date | null,
  ) => {
    if (!start || !end) return false;
    const dateTime = date.getTime();
    const startTime = start.getTime();
    const endTime = end.getTime();
    return dateTime > startTime && dateTime < endTime;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() - 1,
        1,
      ),
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        1,
      ),
    );
  };

  const handleDayClick = (date: Date) => {
    if (mode === "single") {
      setSelectedDate(date);
      onChange?.(date);
      setIsOpen(false);
    } else {
      // Range mode
      if (!rangeStart || (rangeStart && rangeEnd)) {
        // 시작일 선택
        setRangeStart(date);
        setRangeEnd(null);
      } else {
        // 종료일 선택
        if (date < rangeStart) {
          // 종료일이 시작일보다 이전이면 swap
          setRangeEnd(rangeStart);
          setRangeStart(date);
        } else {
          setRangeEnd(date);
        }
      }
    }
  };

  const handleInputChange = (
    type: "single" | "start" | "end",
    dateString: string,
  ) => {
    const date = parseDate(dateString);

    if (mode === "single" && type === "single") {
      setSelectedDate(date);
      onChange?.(date);
    } else if (mode === "range") {
      if (type === "start") {
        setRangeStart(date);
      } else if (type === "end") {
        setRangeEnd(date);
      }
    }
  };

  const handleYearChange = (year: number) => {
    setCurrentMonth(new Date(year, currentMonth.getMonth(), 1));
    setIsYearOpen(false);
  };

  const handleMonthChange = (month: number) => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), month, 1),
    );
    setIsMonthOpen(false);
  };

  const handleReset = () => {
    if (mode === "single") {
      setSelectedDate(null);
      onChange?.(null);
    } else {
      setRangeStart(null);
      setRangeEnd(null);
      onRangeChange?.(null, null);
    }
    // 오늘 날짜가 있는 년/월로 이동
    setCurrentMonth(new Date());
  };

  const handleConfirm = () => {
    if (mode === "range") {
      onRangeChange?.(rangeStart, rangeEnd);
    }
    setIsOpen(false);
  };

  const handleClearStartDate = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRangeStart(null);
  };

  const handleClearEndDate = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRangeEnd(null);
  };

  const renderCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay());

    const days: Date[] = [];
    const current = new Date(startDate);

    for (let i = 0; i < 35; i++) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return (
      <DaysGrid>
        {days.map((day, index) => {
          const dayOfWeek = day.getDay();
          const isOtherMonth = day.getMonth() !== month;
          const isToday = isSameDay(day, today);
          const isSelected =
            mode === "single"
              ? isSameDay(day, selectedDate)
              : false;
          const isStart =
            mode === "range"
              ? isSameDay(day, rangeStart)
              : false;
          const isEnd =
            mode === "range" ? isSameDay(day, rangeEnd) : false;
          const isInRangeDate =
            mode === "range"
              ? isInRange(day, rangeStart, rangeEnd)
              : false;
          const isDisabled =
            (minDate && day < minDate) ||
            (maxDate && day > maxDate);
          const isSunday = dayOfWeek === 0;
          const isSaturday = dayOfWeek === 6;
          const hasBoth = rangeStart && rangeEnd;

          return (
            <DayCell
              key={index}
              onClick={() =>
                !isOtherMonth && handleDayClick(day)
              }
              $isToday={isToday}
              $isSelected={isSelected}
              $isInRange={isInRangeDate}
              $isStart={isStart}
              $isEnd={isEnd}
              $isOtherMonth={isOtherMonth}
              $isDisabled={isDisabled || isOtherMonth}
              $isSunday={isSunday}
              $isSaturday={isSaturday}
              $hasBoth={hasBoth}
            >
              <span>{day.getDate()}</span>
            </DayCell>
          );
        })}
      </DaysGrid>
    );
  };

  const monthNames = [
    "1월",
    "2월",
    "3월",
    "4월",
    "5월",
    "6월",
    "7월",
    "8월",
    "9월",
    "10월",
    "11월",
    "12월",
  ];
  const weekDays = ["일", "월", "화", "수", "목", "금", "토"];
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: 100 },
    (_, i) => currentYear - 50 + i,
  );

  return (
    <Container ref={containerRef}>
      {title && <Title>{title}</Title>}

      <InputGroup onClick={() => setIsOpen(!isOpen)}>
        {mode === "single" ? (
          <InputWrapper>
            <DateInput
              type="date"
              placeholder={placeholder}
              value={formatDate(selectedDate)}
              onChange={(e) =>
                handleInputChange("single", e.target.value)
              }
              onClick={(e) => e.stopPropagation()}
            />
          </InputWrapper>
        ) : (
          <InputWrapper>
            <DateInput
              type="date"
              placeholder={startPlaceholder}
              value={formatDate(rangeStart)}
              onChange={(e) =>
                handleInputChange("start", e.target.value)
              }
              onClick={(e) => {}}
            />
            <Separator>~</Separator>
            <DateInput
              type="date"
              placeholder={endPlaceholder}
              value={formatDate(rangeEnd)}
              onChange={(e) =>
                handleInputChange("end", e.target.value)
              }
              onClick={(e) => {}}
            />
          </InputWrapper>
        )}
        <IconWrapper>
          <Calendar />
        </IconWrapper>
      </InputGroup>

      <CalendarPopup $isOpen={isOpen}>
        <CalendarTitle>
          <TitleText>시작일/종료일 선택</TitleText>
          <CloseButton onClick={() => setIsOpen(false)}>
            <X />
          </CloseButton>
        </CalendarTitle>

        <CalendarBody>
          <CalendarHeader>
            <NavButton onClick={handlePrevMonth}>
              <ChevronLeft />
            </NavButton>

            <MonthYearSelectors>
              <div
                style={{ position: "relative" }}
                ref={yearRef}
              >
                <SelectorButton
                  onClick={() => setIsYearOpen(!isYearOpen)}
                >
                  {currentMonth.getFullYear()}년
                  <ChevronDown />
                </SelectorButton>
                <SelectorDropdown $isOpen={isYearOpen}>
                  {years.map((year) => (
                    <SelectorOption
                      key={year}
                      onClick={() => handleYearChange(year)}
                      $isSelected={
                        year === currentMonth.getFullYear()
                      }
                    >
                      {year}년
                      {year === currentMonth.getFullYear() && (
                        <Check />
                      )}
                    </SelectorOption>
                  ))}
                </SelectorDropdown>
              </div>

              <div
                style={{ position: "relative" }}
                ref={monthRef}
              >
                <SelectorButton
                  onClick={() => setIsMonthOpen(!isMonthOpen)}
                >
                  {monthNames[currentMonth.getMonth()]}
                  <ChevronDown />
                </SelectorButton>
                <SelectorDropdown $isOpen={isMonthOpen}>
                  {monthNames.map((month, index) => (
                    <SelectorOption
                      key={index}
                      onClick={() => handleMonthChange(index)}
                      $isSelected={
                        index === currentMonth.getMonth()
                      }
                    >
                      {month}
                      {index === currentMonth.getMonth() && (
                        <Check />
                      )}
                    </SelectorOption>
                  ))}
                </SelectorDropdown>
              </div>
            </MonthYearSelectors>

            <NavButton onClick={handleNextMonth}>
              <ChevronRight />
            </NavButton>
          </CalendarHeader>

          <WeekDays>
            {weekDays.map((day, index) => (
              <WeekDay
                key={day}
                $isSunday={index === 0}
                $isSaturday={index === 6}
              >
                {day}
              </WeekDay>
            ))}
          </WeekDays>

          {renderCalendar()}

          {mode === "range" && (
            <DateInputsWrapper>
              <DateInputBox>
                <Calendar />
                <DateInputField
                  type="text"
                  placeholder="YYYY.MM.DD"
                  value={formatDateDisplay(rangeStart)}
                  readOnly
                />
                {rangeStart && (
                  <ClearDateButton
                    onClick={handleClearStartDate}
                  >
                    <X />
                  </ClearDateButton>
                )}
              </DateInputBox>
              <DateSeparator>~</DateSeparator>
              <DateInputBox>
                <Calendar />
                <DateInputField
                  type="text"
                  placeholder="YYYY.MM.DD"
                  value={formatDateDisplay(rangeEnd)}
                  readOnly
                />
                {rangeEnd && (
                  <ClearDateButton onClick={handleClearEndDate}>
                    <X />
                  </ClearDateButton>
                )}
              </DateInputBox>
            </DateInputsWrapper>
          )}
        </CalendarBody>

        {mode === "range" && (
          <CalendarFooter>
            <FooterButtons>
              <ResetButton onClick={handleReset}>
                초기화
              </ResetButton>
              <ConfirmButton onClick={handleConfirm}>
                확인
              </ConfirmButton>
            </FooterButtons>
          </CalendarFooter>
        )}
      </CalendarPopup>
    </Container>
  );
}