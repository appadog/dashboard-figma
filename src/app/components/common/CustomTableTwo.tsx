/**
 * CustomTableTwo
 * Figma 디자인 기반 테이블 컴포넌트
 *
 * Props:
 *   columns    - 컬럼 정의 배열
 *   data       - 데이터 배열 (각 항목은 key: string 필수)
 *   pageSize   - 페이지당 행 수 (기본값 20)
 *   totalCount - 헤더에 표시할 전체 건수 (미지정 시 data.length 사용)
 *   selectable - 체크박스 컬럼 표시 여부 (기본값 true)
 *   onSelectionChange - 선택 변경 콜백
 */
import React, { useState, useCallback } from "react";
import styled from "styled-components";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
export interface ColDef<T = any> {
  key: string;
  title: React.ReactNode;
  dataIndex?: keyof T;
  width?: number | string;
  align?: "left" | "center" | "right";
  render?: (
    value: any,
    record: T,
    index: number,
  ) => React.ReactNode;
}

export interface CustomTableTwoProps<
  T extends { key: string },
> {
  columns: ColDef<T>[];
  data: T[];
  pageSize?: number;
  totalCount?: number;
  selectable?: boolean;
  onSelectionChange?: (
    selectedKeys: string[],
    selectedRows: T[],
  ) => void;
}

// ─────────────────────────────────────────────
// Styled Components
// ─────────────────────────────────────────────

/* 전체 래퍼 — flex column, 외곽 border */
const Root = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  font-family: "Pretendard", sans-serif;
  background: #fff;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  overflow: hidden;
`;

/* ── 상단 정보 바 ─────────────────────────── */
const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  height: 40px;
  flex-shrink: 0;
  border-bottom: 1px solid #d9d9d9;
  background: #fff;
`;

const TotalInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #000;
`;

const TotalBold = styled.span`
  font-family: "Pretendard", sans-serif;
  font-weight: 700;
`;

const Divider = styled.div`
  width: 1px;
  height: 12px;
  background: #bfbfbf;
`;

const PageInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 12px;
  color: #000;
`;

/* ── 스크롤 래퍼: 헤더+바디를 하나의 table 안에 ── */
const ScrollWrapper = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;

  /* Webkit — 얇은 오른쪽 스크롤바 */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: #f5f5f5;
    border-left: 1px solid #d9d9d9;
  }
  &::-webkit-scrollbar-thumb {
    background: #d0d0d0;
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: #b0b0b0;
  }

  /* Firefox */
  scrollbar-width: thin;
  scrollbar-color: #d0d0d0 #f5f5f5;
`;

/* 단일 테이블 — colgroup 하나로 헤더·바디 컬럼 너비 공유 */
const BaseTable = styled.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
`;

/* ── 헤더 행 (sticky) ─────────────────────── */
const Thead = styled.thead`
  position: sticky;
  top: 0;
  z-index: 2;
`;

const Th = styled.th<{ $align?: string }>`
  height: 36px;
  padding: 0 12px;
  background: #edf1f9;
  font-size: 14px;
  font-weight: 500;
  color: #8a949e;
  text-align: ${({ $align }) => $align ?? "center"};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  user-select: none;

  &:last-child {
    border-right: none;
  }
`;

const CheckboxTh = styled.th`
  width: 44px;
  height: 36px;
  padding: 0;
  background: #edf1f9;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* ── 데이터 행 ───────────────────────────── */
const Tr = styled.tr<{
  $selected?: boolean;
  $striped?: boolean;
}>`
  height: 36px;
  background: ${({ $selected, $striped }) =>
    $selected
      ? "rgba(0,145,120,0.06)"
      : $striped
        ? "rgba(0,0,0,0.02)"
        : "#fff"};
  transition: background 0.12s;

  &:hover {
    background: ${({ $selected }) =>
      $selected ? "rgba(0,145,120,0.1)" : "rgba(0,0,0,0.03)"};
  }
`;

/* ── 데이터 셀 ───────────────────────────── */
const Td = styled.td<{ $align?: string }>`
  height: 36px;
  padding: 0 12px;
  font-size: 14px;
  color: #000;
  text-align: ${({ $align }) => $align ?? "center"};
  vertical-align: middle;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  border-right: 1px solid rgba(0, 0, 0, 0.1);

  &:last-child {
    border-right: none;
  }
`;

const CheckboxTd = styled.td`
  width: 44px;
  height: 36px;
  padding: 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  border-right: 1px solid rgba(0, 0, 0, 0.1);

  /* Flex container로 만들어 체크박스 완벽 중앙 정렬 */
  display: flex;
  align-items: center;
  justify-content: center;
`;

/* ── 커스텀 체크박스 ─────────────────────── */
const CheckboxWrap = styled.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  cursor: pointer;
  flex-shrink: 0;
`;

const HiddenInput = styled.input.attrs({ type: "checkbox" })`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
`;

const CheckboxBox = styled.div<{
  $checked?: boolean;
  $indeterminate?: boolean;
}>`
  width: 16px;
  height: 16px;
  border-radius: 3px;
  background: ${({ $checked, $indeterminate }) =>
    $checked || $indeterminate ? "#009178" : "#fff"};
  box-shadow:
    inset 0px -1px 1px rgba(16, 22, 26, 0.1),
    inset 0px 0px 0px 1px rgba(16, 22, 26, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s;
  flex-shrink: 0;
  position: relative;
`;

const CheckMark = styled.svg`
  width: 10px;
  height: 10px;
  display: block;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const IndetermMark = styled.div`
  width: 8px;
  height: 2px;
  background: #fff;
  border-radius: 1px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

function Checkbox({
  checked,
  indeterminate,
  onChange,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
}) {
  return (
    <CheckboxWrap onClick={(e) => e.stopPropagation()}>
      <HiddenInput checked={checked} onChange={onChange} />
      <CheckboxBox
        $checked={checked}
        $indeterminate={indeterminate}
      >
        {indeterminate && !checked ? (
          <IndetermMark />
        ) : checked ? (
          <CheckMark viewBox="0 0 10 10" fill="none">
            <path
              d="M1.5 5L4 7.5L8.5 2.5"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </CheckMark>
        ) : null}
      </CheckboxBox>
    </CheckboxWrap>
  );
}

/* ── 페이지네이션 ────────────────────────── */
const PaginationBar = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px 12px;
  border-top: 1px solid #d9d9d9;
  background: #fff;
`;

const PageBtn = styled.button<{ $active?: boolean }>`
  min-width: 28px;
  height: 28px;
  padding: 0 6px;
  border-radius: 4px;
  border: 1px solid
    ${({ $active }) => ($active ? "#009178" : "#d9d9d9")};
  background: ${({ $active }) =>
    $active ? "#009178" : "#fff"};
  color: ${({ $active }) => ($active ? "#fff" : "#454545")};
  font-size: 12px;
  font-family: "Pretendard", sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;

  &:hover:not(:disabled) {
    border-color: #009178;
    color: ${({ $active }) => ($active ? "#fff" : "#009178")};
  }

  &:disabled {
    color: #bfbfbf;
    border-color: #e8e8e8;
    cursor: default;
    background: #fff;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

// ─────────────────────────────────────────────
// ColGroup
// ─────────────────────────────────────────────
function ColGroup({
  cols,
  selectable,
}: {
  cols: ColDef<any>[];
  selectable: boolean;
}) {
  return (
    <colgroup>
      {selectable && <col style={{ width: 44 }} />}
      {cols.map((col, idx) => {
        // 마지막 컬럼은 width를 지정하지 않아
        // 스크롤바 등으로 가용 너비가 줄어들 때 마지막 컬럼만 수축
        const isLast = idx === cols.length - 1;
        if (isLast) {
          return <col key={col.key} />;
        }
        const w =
          col.width !== undefined
            ? typeof col.width === "number"
              ? `${col.width}px`
              : col.width
            : undefined;
        return (
          <col
            key={col.key}
            style={w ? { width: w } : undefined}
          />
        );
      })}
    </colgroup>
  );
}

// ─────────────────────────────────────────────
// Pagination helper
// ─────────────────────────────────────────────
function buildPages(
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
// Component
// ─────────────────────────────────────────────
export default function CustomTableTwo<
  T extends { key: string },
>({
  columns,
  data,
  pageSize = 20,
  totalCount,
  selectable = true,
  onSelectionChange,
}: CustomTableTwoProps<T>) {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(
    new Set(),
  );
  const [currentPage, setCurrentPage] = useState(1);

  const totalRows = totalCount ?? data.length;
  const totalPages = Math.ceil(data.length / pageSize);
  const pagedData = data.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // ── Select helpers ──
  const toggleSelect = useCallback(
    (key: string) => {
      setSelectedKeys((prev) => {
        const next = new Set(prev);
        next.has(key) ? next.delete(key) : next.add(key);
        onSelectionChange?.(
          Array.from(next),
          data.filter((r) => next.has(r.key)),
        );
        return next;
      });
    },
    [data, onSelectionChange],
  );

  const allPageSelected =
    pagedData.length > 0 &&
    pagedData.every((r) => selectedKeys.has(r.key));
  const somePageSelected =
    !allPageSelected &&
    pagedData.some((r) => selectedKeys.has(r.key));

  const toggleAll = useCallback(() => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        pagedData.forEach((r) => next.delete(r.key));
      } else {
        pagedData.forEach((r) => next.add(r.key));
      }
      onSelectionChange?.(
        Array.from(next),
        data.filter((r) => next.has(r.key)),
      );
      return next;
    });
  }, [allPageSelected, pagedData, data, onSelectionChange]);

  const goPage = (p: number) => setCurrentPage(p);

  return (
    <Root>
      {/* ── 상단 바 ── */}
      <TopBar>
        <TotalInfo>
          <span>전체 </span>
          <TotalBold>{totalRows.toLocaleString()}</TotalBold>
          <span style={{ color: "#8c8c8c" }}>건</span>
          <Divider />
          <span>현재 페이지 </span>
          <TotalBold>{currentPage}</TotalBold>
          <span style={{ color: "#8c8c8c" }}>
            /{totalPages}
          </span>
        </TotalInfo>
        <PageInfo>
          <span style={{ fontSize: 12, color: "#8c8c8c" }}>
            {`${(currentPage - 1) * pageSize + 1}–${Math.min(
              currentPage * pageSize,
              data.length,
            )} / ${data.length}개`}
          </span>
        </PageInfo>
      </TopBar>

      {/* ── 단일 테이블 (sticky thead) ── */}
      <ScrollWrapper>
        <BaseTable>
          <ColGroup cols={columns} selectable={selectable} />

          {/* sticky 헤더 */}
          <Thead>
            <tr>
              {selectable && (
                <CheckboxTh>
                  <Checkbox
                    checked={allPageSelected}
                    indeterminate={somePageSelected}
                    onChange={toggleAll}
                  />
                </CheckboxTh>
              )}
              {columns.map((col) => (
                <Th key={col.key} $align={col.align}>
                  {col.title}
                </Th>
              ))}
            </tr>
          </Thead>

          {/* 바디 */}
          <tbody>
            {pagedData.map((record, rowIdx) => {
              const isSelected = selectedKeys.has(record.key);
              // const isStriped = rowIdx % 2 === 1;
              const isStriped = false;

              return (
                <Tr
                  key={record.key}
                  $selected={isSelected}
                  $striped={isStriped}
                  onClick={() =>
                    selectable && toggleSelect(record.key)
                  }
                  style={{
                    cursor: selectable ? "pointer" : "default",
                  }}
                >
                  {selectable && (
                    <CheckboxTd>
                      <Checkbox
                        checked={isSelected}
                        onChange={() =>
                          toggleSelect(record.key)
                        }
                      />
                    </CheckboxTd>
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
              );
            })}
          </tbody>
        </BaseTable>
      </ScrollWrapper>

      {/* ── 페이지네이션 ── */}
      {totalPages > 1 && (
        <PaginationBar>
          <PageBtn
            disabled={currentPage === 1}
            onClick={() => goPage(currentPage - 1)}
          >
            <ChevronLeft />
          </PageBtn>

          {buildPages(currentPage, totalPages).map((p, idx) =>
            p === "..." ? (
              <PageBtn
                key={`ellipsis-${idx}`}
                disabled
                style={{ border: "none", color: "#bfbfbf" }}
              >
                …
              </PageBtn>
            ) : (
              <PageBtn
                key={p}
                $active={p === currentPage}
                onClick={() => goPage(p as number)}
              >
                {p}
              </PageBtn>
            ),
          )}

          <PageBtn
            disabled={currentPage === totalPages}
            onClick={() => goPage(currentPage + 1)}
          >
            <ChevronRight />
          </PageBtn>
        </PaginationBar>
      )}
    </Root>
  );
}