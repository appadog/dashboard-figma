import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { Trash2, ArrowUp, ArrowDown } from "lucide-react";
import {
  List,
  AutoSizer,
  CellMeasurer,
  CellMeasurerCache,
} from "react-virtualized";
import "react-virtualized/styles.css";
import {
  ControlBar,
  FilterBar,
  FilterGroup,
  FilterLabel,
  LevelButton,
  SearchInput,
  LogContainer,
  LogLine,
  LogTimestamp,
  LogLevelBadge,
  LogMessage,
  EmptyState,
  ControlButton,
} from "./styles";
import { LogLevel, LogFilter } from "./types";
import { useLogSession } from "./useLogSession";

interface LogProps {
  socketUrl: string;
  onStatusChange?: (
    connected: boolean,
    totalLogs: number,
    filteredLogs: number,
  ) => void;
}

export default function Log({
  socketUrl,
  onStatusChange,
}: LogProps) {
  // useLogSession 훅 사용
  const { logs, isConnected, clearLogs } = useLogSession({
    socketUrl,
    onStatusChange: (connected, total) => {
      // filteredLogs는 아래에서 계산되므로 여기서는 total만 전달
      if (onStatusChange) {
        onStatusChange(connected, total, filteredLogs.length);
      }
    },
  });

  const [filter, setFilter] = useState<LogFilter>({
    levels: ["debug", "info", "warning", "error"],
    searchQuery: "",
  });
  const containerWidthRef = useRef(0);
  const listRef = useRef<List>(null);
  const autoScrollRef = useRef(true);

  // CellMeasurerCache for dynamic heights
  const cache = useMemo(
    () =>
      new CellMeasurerCache({
        fixedWidth: true,
        defaultHeight: 24,
      }),
    [],
  );

  // Width 변경 핸들러 (AutoSizer의 onResize 콜백용)
  const handleResize = useCallback(
    ({ width }: { width: number; height: number }) => {
      if (
        width !== containerWidthRef.current &&
        containerWidthRef.current > 0
      ) {
        containerWidthRef.current = width;
        cache.clearAll();
        if (listRef.current) {
          listRef.current.recomputeRowHeights();
        }
      } else if (containerWidthRef.current === 0) {
        containerWidthRef.current = width;
      }
    },
    [cache],
  );

  // 레벨 필터 토글
  const toggleLevel = (level: LogLevel) => {
    setFilter((prev) => {
      const isActive = prev.levels.includes(level);
      if (isActive) {
        // 최소 1개는 선택되어야 함
        if (prev.levels.length === 1) return prev;
        return {
          ...prev,
          levels: prev.levels.filter((l) => l !== level),
        };
      } else {
        return {
          ...prev,
          levels: [...prev.levels, level],
        };
      }
    });
    // 필터 변경 시 캐시 초기화
    cache.clearAll();
  };

  // 검색어 변경
  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setFilter((prev) => ({
      ...prev,
      searchQuery: e.target.value,
    }));
    // 검색 시 캐시 초기화
    cache.clearAll();
  };

  // Clear 로그
  const handleClear = () => {
    clearLogs();
    cache.clearAll();
  };

  // Scroll to Top
  const handleScrollToTop = () => {
    if (listRef.current) {
      listRef.current.scrollToRow(0);
      autoScrollRef.current = false;
    }
  };

  // Scroll to Bottom
  const handleScrollToBottom = () => {
    if (listRef.current && filteredLogs.length > 0) {
      listRef.current.scrollToRow(filteredLogs.length - 1);
      autoScrollRef.current = true;
    }
  };

  // 스크롤 이벤트 핸들러
  const handleScroll = useCallback(
    ({ clientHeight, scrollHeight, scrollTop }: any) => {
      const isAtBottom =
        scrollHeight - scrollTop - clientHeight < 50;
      autoScrollRef.current = isAtBottom;
    },
    [],
  );

  // 필터링된 로그 (useMemo로 최적화)
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const levelMatch = filter.levels.includes(log.level);
      const searchMatch =
        filter.searchQuery === "" ||
        log.message
          .toLowerCase()
          .includes(filter.searchQuery.toLowerCase());
      return levelMatch && searchMatch;
    });
  }, [logs, filter]);

  // 자동 스크롤
  useEffect(() => {
    if (
      autoScrollRef.current &&
      listRef.current &&
      filteredLogs.length > 0
    ) {
      listRef.current.scrollToRow(filteredLogs.length - 1);
    }
  }, [filteredLogs.length]);

  // 로그 행 렌더링
  const rowRenderer = useCallback(
    ({ index, key, parent, style }: any) => {
      const log = filteredLogs[index];

      // pod_name이나 service 정보가 있으면 메시지에 prefix 추가
      let displayMessage = log.message;
      if (log.pod_name || log.service) {
        const prefix = [];
        if (log.service) prefix.push(`[${log.service}]`);
        if (log.pod_name) prefix.push(`[${log.pod_name}]`);
        displayMessage = `${prefix.join(" ")} ${log.message}`;
      }

      return (
        <CellMeasurer
          key={key}
          cache={cache}
          parent={parent}
          columnIndex={0}
          rowIndex={index}
        >
          <div style={style}>
            <LogLine $level={log.level}>
              <LogTimestamp>{log.timestamp}</LogTimestamp>
              <LogLevelBadge $level={log.level}>
                [{log.level}]
              </LogLevelBadge>
              <LogMessage $level={log.level}>
                {displayMessage}
              </LogMessage>
            </LogLine>
          </div>
        </CellMeasurer>
      );
    },
    [filteredLogs, cache],
  );

  return (
    <>
      <ControlBar>
        <FilterBar>
          <FilterGroup>
            <FilterLabel>Filter:</FilterLabel>
            {(
              [
                "debug",
                "info",
                "warning",
                "error",
              ] as LogLevel[]
            ).map((level) => (
              <LevelButton
                key={level}
                $active={filter.levels.includes(level)}
                $level={level}
                onClick={() => toggleLevel(level)}
              >
                {level}
              </LevelButton>
            ))}
          </FilterGroup>
          <SearchInput
            type="text"
            placeholder="Search logs..."
            value={filter.searchQuery}
            onChange={handleSearchChange}
          />
        </FilterBar>
        <ControlButton
          onClick={handleScrollToTop}
          title="Scroll to top"
        >
          <ArrowUp />
          Top
        </ControlButton>
        <ControlButton
          onClick={handleScrollToBottom}
          title="Scroll to bottom"
        >
          <ArrowDown />
          Bottom
        </ControlButton>
        <ControlButton
          onClick={handleClear}
          title="Clear all logs"
        >
          <Trash2 />
          Clear
        </ControlButton>
      </ControlBar>

      <LogContainer>
        {filteredLogs.length === 0 ? (
          <EmptyState>
            <p>No logs to display</p>
          </EmptyState>
        ) : (
          <AutoSizer onResize={handleResize}>
            {({ height, width }) => {
              return (
                <List
                  ref={listRef}
                  width={width}
                  height={height}
                  rowCount={filteredLogs.length}
                  rowHeight={cache.rowHeight}
                  rowRenderer={rowRenderer}
                  onScroll={handleScroll}
                  overscanRowCount={10}
                  deferredMeasurementCache={cache}
                  style={{
                    outline: "none",
                  }}
                />
              );
            }}
          </AutoSizer>
        )}
      </LogContainer>
    </>
  );
}