/**
 * CustomTable — Ant Design 없이 순수 React + styled-components로 구현.
 *
 * [스크롤 전략]
 * thead / tbody 를 각각 별도 <table> 로 분리하고,
 * 동일한 colgroup(width)을 두 테이블에 모두 적용해 컬럼 폭을 맞춥니다.
 * body 테이블만 overflow-y: auto 컨테이너 안에 넣어 thead는 고정됩니다.
 */
import React, { useState, useCallback } from "react";
import styled from "styled-components";
import {
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { RAW_ENTRIES } from "../../data/tableData";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
export interface ColumnDef<T = any> {
  key: string;
  title: React.ReactNode;
  dataIndex?: keyof T;
  /** px 숫자 또는 CSS 문자열. undefined 면 auto */
  width?: number | string;
  align?: "left" | "center" | "right";
  render?: (
    value: any,
    record: T,
    index: number,
  ) => React.ReactNode;
}

export interface CustomTableProps<T extends { key: string }> {
  data?: T[];
  columns?: ColumnDef<T>[];
  pageSize?: number;
  selectable?: boolean;
  expandable?: boolean;
  expandedRowRender?: (record: T) => React.ReactNode;
  rowClassName?: (record: T, index: number) => string;
  onSelectionChange?: (
    selectedKeys: string[],
    selectedRows: T[],
  ) => void;
}

// ─────────────────────────────────────────────
// Styled Components
// ─────────────────────────────────────────────
const Root = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  font-family: "Pretendard", sans-serif;
  background: #fff;
  overflow: hidden;
`;

/* 고정 헤더 테이블 래퍼 — 스크롤 없음 */
const HeadWrapper = styled.div`
  flex-shrink: 0;
  overflow: hidden;
  /* 스크롤바 너비(4px)만큼만 예약 — 브라우저 기본값 대신 고정 */
  // padding-right: 4px;
  // scrollbar-gutter: stable;
`;

/* 스크롤되는 body 래퍼 */
const BodyWrapper = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;

  /* Firefox */
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.13) transparent;

  /* Webkit */
  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.13);
    border-radius: 999px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.25);
  }
`;

const BaseTable = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 0;
`;

// ─── Head ──────────────────────────────────────
const Th = styled.th<{ $align?: string }>`
  background: #f4f5f9;
  color: #8a949e;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 16px;
  border: none;
  letter-spacing: -0.1px;
  white-space: nowrap;
  user-select: none;
  text-align: ${({ $align }) => $align ?? "center"};

  &:first-child {
    border-radius: 4px 0 0 4px;
  }
  &:last-child {
    border-radius: 0 4px 4px 0;
  }
`;

// ─── Body row ──────────────────────────────────
const Tr = styled.tr<{
  $selected?: boolean;
  $disabled?: boolean;
}>`
  height: 36px;
  background: ${({ $selected }) =>
    $selected ? "rgba(0,145,120,0.05)" : "#fff"};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  transition: background 0.15s;

  &:hover td {
    background: ${({ $selected }) =>
      $selected
        ? "rgba(0,145,120,0.08)"
        : "rgba(0,145,120,0.03)"} !important;
  }
`;

const Td = styled.td<{ $align?: string }>`
  border-bottom: 1px solid #e6e8ea;
  padding: 0 16px;
  height: 36px;
  max-height: 36px;
  font-size: 14px;
  color: #1e2124;
  letter-spacing: -0.1px;
  text-align: ${({ $align }) => $align ?? "center"};
  vertical-align: middle;
  background: inherit;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: background 0.15s;
`;

// ─── Expanded row ──────────────────────────────
const ExpandedTr = styled.tr`
  background: #fff;
`;

const ExpandedTd = styled.td`
  padding: 0;
  border-bottom: 1px solid #e6e8ea;
  background: #fff;
`;

const ExpandedInner = styled.div`
  padding: 16px 48px;
  font-size: 14px;
  line-height: 1.6;
  color: #1e2124;
  white-space: pre-wrap;
  word-break: break-word;
  letter-spacing: -0.1px;
`;

// ─── Expand icon ───────────────────────────────
const ExpandIconBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #edfffc;
  border: 1px solid rgba(0, 145, 120, 0.25);
  cursor: pointer;
  transition: all 0.2s;
  padding: 0;
  margin: 0 auto;

  svg {
    width: 13px;
    height: 13px;
    color: #009178;
    transition: color 0.2s;
  }

  &:hover {
    background: #009178;
    svg {
      color: #fff;
    }
  }
`;

// ─── Checkbox ──────────────────────────────────
const StyledCheckbox = styled.input.attrs({ type: "checkbox" })`
  width: 15px;
  height: 15px;
  accent-color: #009178;
  cursor: pointer;
  border-radius: 4px;
`;

// ─── Toggle ────────────────────────────────────
const Toggle = styled.button<{ $checked: boolean }>`
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  padding: 2px;
  transition: background 0.2s;
  background: ${({ $checked }) =>
    $checked ? "#009178" : "#e6e8ea"};

  &::after {
    content: "";
    display: block;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    transition: transform 0.2s;
    transform: ${({ $checked }) =>
      $checked ? "translateX(16px)" : "translateX(0)"};
  }
`;

// ─── Cell helpers ──────────────────────────────
const ContentPreview = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
`;

const DateTimeWrapper = styled.div`
  display: flex;
  gap: 8px;

  white-space: nowrap;
`;

// ─────────────────────────────────────────────
// Pagination
// ─────────────────────────────────────────────
const PaginationBar = styled.div`
  flex-shrink: 0;
  border-top: 1px solid #e6e8ea;
  padding: 10px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
`;

const TotalText = styled.span`
  color: #6d7882;
  font-size: 13px;
`;

const PageControls = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const PageBtn = styled.button<{ $active?: boolean }>`
  min-width: 32px;
  height: 32px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid
    ${({ $active }) => ($active ? "#009178" : "#cdd1d5")};
  background: ${({ $active }) =>
    $active ? "#009178" : "#fff"};
  color: ${({ $active }) => ($active ? "#fff" : "#1e2124")};
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
  font-family: "Pretendard", sans-serif;

  &:hover:not(:disabled) {
    border-color: #009178;
    color: ${({ $active }) => ($active ? "#fff" : "#009178")};
  }

  &:disabled {
    color: #b1b8be;
    border-color: #e6e8ea;
    cursor: default;
    background: #fff;
  }

  svg {
    width: 15px;
    height: 15px;
  }
`;

// ─────────────────────────────────────────────
// Mock Data
// ─────────────────────────────────────────────
interface DefaultDataType {
  key: string;
  no: string;
  charCount: number;
  preview: string;
  fullContent: string;
  collectedDate: string;
  collectedTime: string;
  active: boolean;
}

function makeDate(offset: number): [string, string] {
  const base = new Date(2025, 0, 1);
  base.setDate(base.getDate() + offset);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, "0");
  const d = String(base.getDate()).padStart(2, "0");
  const h = String((offset * 7) % 24).padStart(2, "0");
  const min = String((offset * 13) % 60).padStart(2, "0");
  return [`${y}.${m}.${d}`, `${h}:${min}`];
}

const DEFAULT_MOCK: DefaultDataType[] = Array.from(
  { length: 90 },
  (_, i) => {
    const entry = RAW_ENTRIES[i % RAW_ENTRIES.length];
    const [date, time] = makeDate(i);
    return {
      key: String(i + 1),
      no: `# ${i + 1}`,
      charCount:
        entry.charCount +
        Math.floor(i / RAW_ENTRIES.length) * 12,
      preview: entry.preview,
      fullContent: entry.fullContent,
      collectedDate: date,
      collectedTime: time,
      active: i % 5 !== 3,
    };
  },
);

// ─────────────────────────────────────────────
// Pagination helper
// ─────────────────────────────────────────────
function buildPageNumbers(
  current: number,
  total: number,
): (number | "...")[] {
  if (total <= 7)
    return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "...")[] = [];
  if (current <= 4) {
    pages.push(1, 2, 3, 4, 5, "...", total);
  } else if (current >= total - 3) {
    pages.push(
      1,
      "...",
      total - 4,
      total - 3,
      total - 2,
      total - 1,
      total,
    );
  } else {
    pages.push(
      1,
      "...",
      current - 1,
      current,
      current + 1,
      "...",
      total,
    );
  }
  return pages;
}

// ─────────────────────────────────────────────
// colgroup — 두 테이블에서 공유해 컬럼 폭 일치
// ─────────────────────────────────────────────
function ColGroup({
  cols,
  selectable,
}: {
  cols: ColumnDef<any>[];
  selectable: boolean;
}) {
  return (
    <colgroup>
      {selectable && <col style={{ width: 48 }} />}
      {cols.map((col) => {
        const w =
          col.width !== undefined
            ? typeof col.width === "number"
              ? col.width
              : col.width
            : undefined;
        return (
          <col
            key={col.key}
            style={w !== undefined ? { width: w } : undefined}
          />
        );
      })}
    </colgroup>
  );
}

/**
 * React.Fragment 에 key 를 쓰면 Figma FGCmp 가 data-* props 를 주입해
 * "Invalid prop supplied to React.Fragment" 경고가 발생합니다.
 * 실제 컴포넌트로 감싸면 FGCmp 가 Fragment 대신 이 컴포넌트를 대상으로
 * props 를 전달하므로 Fragment 에 닿지 않습니다.
 */
const RowGroup = ({
  children,
}: {
  children: React.ReactNode;
}) => <>{children}</>;

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────
export default function CustomTable<
  T extends { key: string } = DefaultDataType,
>({
  data,
  columns: customColumns,
  pageSize = 20,
  selectable = true,
  expandable = true,
  expandedRowRender,
  rowClassName,
  onSelectionChange,
}: CustomTableProps<T>) {
  const rawData = (data ?? DEFAULT_MOCK) as T[];

  const [tableData, setTableData] = useState<T[]>(rawData);
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(
    new Set(),
  );
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(
    new Set(),
  );
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(tableData.length / pageSize);
  const pagedData = tableData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // ── Expand ──────────────────────────────────
  const toggleExpand = useCallback((key: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }, []);

  // ── Select ──────────────────────────────────
  const toggleSelect = useCallback(
    (key: string) => {
      setSelectedKeys((prev) => {
        const next = new Set(prev);
        next.has(key) ? next.delete(key) : next.add(key);
        onSelectionChange?.(
          Array.from(next),
          tableData.filter((r) => next.has(r.key)),
        );
        return next;
      });
    },
    [tableData, onSelectionChange],
  );

  const allPageSelected =
    pagedData.length > 0 &&
    pagedData.every((r) => selectedKeys.has(r.key));
  const somePageSelected = pagedData.some((r) =>
    selectedKeys.has(r.key),
  );

  const toggleSelectAll = useCallback(() => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        pagedData.forEach((r) => next.delete(r.key));
      } else {
        pagedData.forEach((r) => next.add(r.key));
      }
      onSelectionChange?.(
        Array.from(next),
        tableData.filter((r) => next.has(r.key)),
      );
      return next;
    });
  }, [
    allPageSelected,
    pagedData,
    tableData,
    onSelectionChange,
  ]);

  // ── Toggle switch ────────────────────────────
  const handleToggle = useCallback((key: string) => {
    setTableData(
      (prev) =>
        prev.map((r: any) =>
          r.key === key ? { ...r, active: !r.active } : r,
        ) as T[],
    );
  }, []);

  // ── Default columns ──────────────────────────
  const defaultColumns: ColumnDef<DefaultDataType>[] = [
    {
      key: "expand-icon",
      title: "",
      width: 48,
      align: "center",
      render: (_, record) => {
        const isExp = expandedKeys.has(record.key);
        return (
          <ExpandIconBtn
            onClick={() => toggleExpand(record.key)}
          >
            {isExp ? <Minus /> : <Plus />}
          </ExpandIconBtn>
        );
      },
    },
    {
      key: "no",
      title: "No",
      dataIndex: "no",
      width: 80,
      align: "center",
    },
    {
      key: "charCount",
      title: "문자 수",
      dataIndex: "charCount",
      width: 90,
      align: "center",
    },
    {
      key: "preview",
      title: "내용 미리보기",
      dataIndex: "preview",
      align: "left",
      render: (text) => <ContentPreview>{text}</ContentPreview>,
    },
    {
      key: "collectedDate",
      title: "수집일",
      align: "left",
      width: 180,
      render: (_, record) => (
        <DateTimeWrapper>
          <span>{record.collectedDate}</span>
          <span>{record.collectedTime}</span>
        </DateTimeWrapper>
      ),
    },
    {
      key: "active",
      title: "사용 여부",
      dataIndex: "active",
      width: 100,
      align: "center",
      render: (active, record) => (
        <Toggle
          $checked={active}
          onClick={() => handleToggle(record.key)}
        />
      ),
    },
  ];

  const columns = (customColumns ??
    defaultColumns) as ColumnDef<T>[];
  const colSpan = columns.length + (selectable ? 1 : 0);

  const defaultExpanded = (record: any) => (
    <ExpandedInner>{record.fullContent}</ExpandedInner>
  );
  const renderExpanded = expandedRowRender ?? defaultExpanded;

  return (
    <Root>
      {/* ── 고정 헤더 테이블 ── */}
      <HeadWrapper>
        <BaseTable>
          <ColGroup cols={columns} selectable={selectable} />
          <thead>
            <tr>
              {selectable && (
                <Th as="th" $align="center">
                  <StyledCheckbox
                    checked={allPageSelected}
                    ref={(el) => {
                      if (el)
                        el.indeterminate =
                          somePageSelected && !allPageSelected;
                    }}
                    onChange={toggleSelectAll}
                  />
                </Th>
              )}
              {columns.map((col) => (
                <Th key={col.key} $align={col.align}>
                  {col.title}
                </Th>
              ))}
            </tr>
          </thead>
        </BaseTable>
      </HeadWrapper>

      {/* ── 스크롤 body 테이블 ── */}
      <BodyWrapper>
        <BaseTable>
          <ColGroup cols={columns} selectable={selectable} />
          <tbody>
            {pagedData.map((record, rowIdx) => {
              const isSelected = selectedKeys.has(record.key);
              const isExpanded = expandedKeys.has(record.key);
              const extraClass =
                rowClassName?.(record, rowIdx) ?? "";
              const isDisabled =
                extraClass.includes("disabled");

              return (
                <RowGroup key={record.key}>
                  <Tr
                    $selected={isSelected}
                    $disabled={isDisabled}
                  >
                    {selectable && (
                      <Td $align="center" style={{ width: 48 }}>
                        <StyledCheckbox
                          checked={isSelected}
                          onChange={() =>
                            toggleSelect(record.key)
                          }
                        />
                      </Td>
                    )}
                    {columns.map((col) => {
                      const rawVal = col.dataIndex
                        ? (record as any)[col.dataIndex]
                        : undefined;
                      const cell = col.render
                        ? col.render(rawVal, record, rowIdx)
                        : rawVal;
                      return (
                        <Td key={col.key} $align={col.align}>
                          {cell}
                        </Td>
                      );
                    })}
                  </Tr>

                  {expandable && isExpanded && (
                    <ExpandedTr key={`${record.key}-exp`}>
                      <ExpandedTd colSpan={colSpan}>
                        {renderExpanded(record)}
                      </ExpandedTd>
                    </ExpandedTr>
                  )}
                </RowGroup>
              );
            })}
          </tbody>
        </BaseTable>
      </BodyWrapper>

      {/* ── 페이지네이션 ── */}
      <PaginationBar>
        <TotalText>
          {`${(currentPage - 1) * pageSize + 1}–${Math.min(
            currentPage * pageSize,
            tableData.length,
          )} / 총 ${tableData.length}개`}
        </TotalText>
        <PageControls>
          <PageBtn
            disabled={currentPage === 1}
            onClick={() => {
              setCurrentPage((p) => p - 1);
              setExpandedKeys(new Set());
            }}
          >
            <ChevronLeft />
          </PageBtn>

          {buildPageNumbers(currentPage, totalPages).map(
            (p, idx) =>
              p === "..." ? (
                <PageBtn
                  key={`ellipsis-${idx}`}
                  disabled
                  style={{ border: "none", color: "#8a949e" }}
                >
                  …
                </PageBtn>
              ) : (
                <PageBtn
                  key={p}
                  $active={p === currentPage}
                  onClick={() => {
                    setCurrentPage(p as number);
                    setExpandedKeys(new Set());
                  }}
                >
                  {p}
                </PageBtn>
              ),
          )}

          <PageBtn
            disabled={currentPage === totalPages}
            onClick={() => {
              setCurrentPage((p) => p + 1);
              setExpandedKeys(new Set());
            }}
          >
            <ChevronRight />
          </PageBtn>
        </PageControls>
      </PaginationBar>
    </Root>
  );
}