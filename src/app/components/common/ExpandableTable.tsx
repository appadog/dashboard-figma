import { useState, useRef, useEffect } from "react";
import {
  Table,
  ConfigProvider,
  Pagination,
} from "antd";
import type { TableColumnsType, TableProps } from "antd";
import styled from "styled-components";


// Styled components for custom styling
const TableWrapper = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;

  .ant-table {
    background: transparent;
    font-family: "Pretendard", sans-serif;
  }
  .ant-table-cell-scrollbar {
    display: none;
  }

  .ant-table-container table {
  }

  /* scroll.y 사용 시 자동으로 헤더/바디 분리됨 */
  /* 행이 적을 때 스크롤바 생기지 않도록 auto로 재정의 */
  .ant-table-body {
    overflow-y: auto !important;
  }

  .ant-table-thead > tr {
    background: transparent;
  }

  .ant-table-thead > tr > th {
    background-color: #f4f5f9 !important;
    color: #8a949e;
    font-size: 14px;
    font-weight: 500;
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    letter-spacing: -0.1px;
    text-align: center;

    &::before {
      display: none !important;
    }
  }

  .ant-table-tbody > tr {
    transition: background 0.2s;

    &:hover:not(.ant-table-expanded-row) > td {
      background: rgba(0, 145, 120, 0.03) !important;
    }

    > td {
      border-bottom: 1px solid #e6e8ea;
      padding: 8px 16px;
      font-size: 14px;
      color: #1e2124;
      letter-spacing: -0.1px;
      text-align: center;
      vertical-align: middle;
      transition: background 0.2s;
    }

    &.ant-table-row-level-0 {
      > td {
        background: white;
      }
    }

    &.ant-table-row-selected {
      > td {
        background: rgba(0, 145, 120, 0.05) !important;
      }

      &:hover > td {
        background: rgba(0, 145, 120, 0.08) !important;
      }
    }

    &.ant-table-expanded-row {
      > td {
        padding: 0 !important;
        border-bottom: 1px solid #e6e8ea;
        background: white !important;
      }

      .ant-table-expanded-row-fixed {
        margin: 0;
        padding: 24px 48px;
        background: white;
      }
    }
  }

  .ant-table-row-disabled {
    color: #8a949e !important;

    td {
      color: #8a949e !important;
    }
  }

  .ant-table-cell {
    transition: none !important;
  }

  .ant-table-expanded-row-level-1 {
    background: white !important;
  }

  .ant-table-selection-column {
    padding: 8px 16px !important;
  }
`;

const PaginationBar = styled.div`
  flex-shrink: 0;
  position: sticky;
  bottom: 0;
  background: #ffffff;
  border-top: 1px solid #e6e8ea;
  padding: 10px 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .total-text {
    color: #6d7882;
    font-size: 13px;
  }

  .ant-pagination {
    display: flex;
    align-items: center;
    margin: 0 !important;
  }

  .ant-pagination-item {
    border-radius: 6px;
    border-color: #cdd1d5;
    min-width: 32px;
    height: 32px;
    line-height: 30px;
    font-size: 13px;

    a {
      color: #1e2124;
    }

    &:hover {
      border-color: #009178;
      a {
        color: #009178;
      }
    }
  }

  .ant-pagination-item-active {
    background-color: #009178;
    border-color: #009178;

    a {
      color: #ffffff !important;
    }

    &:hover {
      background-color: #007460;
      border-color: #007460;
    }
  }

  .ant-pagination-prev,
  .ant-pagination-next {
    border-radius: 6px;
    min-width: 32px;
    height: 32px;
    line-height: 30px;

    .ant-pagination-item-link {
      border-radius: 6px;
      border-color: #cdd1d5;
      color: #1e2124;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    &:hover .ant-pagination-item-link {
      border-color: #009178;
      color: #009178;
    }

    &.ant-pagination-disabled .ant-pagination-item-link {
      color: #b1b8be;
      border-color: #e6e8ea;
    }
  }
`;

const ExpandedContent = styled.div`
  font-size: 14px;
  line-height: 1.6;
  color: #1e2124;
  white-space: pre-wrap;
  word-break: break-word;
  letter-spacing: -0.1px;
`;



interface ExpandableTableProps<T extends { key: string } = any> {
  /** 컬럼 정의 (필수) */
  columns: TableColumnsType<T>;
  /** 테이블 데이터 (필수) */
  data: T[];
  /** 페이지당 행 수 (기본값 20) */
  pageSize?: number;
  expandable?: boolean;
  selectable?: boolean;
  expandedRowRender?: (record: T) => React.ReactNode;
  scroll?: { x?: number | string; y?: number | string };
  onSelectionChange?: (
    selectedRowKeys: React.Key[],
    selectedRows: T[],
  ) => void;
  rowClassName?: (record: T, index: number) => string;
}

export default function ExpandableTable<T extends { key: string }>({
  columns,
  data,
  pageSize = 20,
  expandable = true,
  selectable = true,
  expandedRowRender,
  scroll,
  onSelectionChange,
  rowClassName: customRowClassName,
}: ExpandableTableProps<T>) {
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  // 테이블 영역 높이 측정 → scroll.y 계산
  const tableAreaRef = useRef<HTMLDivElement>(null);
  const [bodyHeight, setBodyHeight] = useState(400);

  useEffect(() => {
    const el = tableAreaRef.current;
    if (!el) return;
    const update = () => {
      const header = el.querySelector(".ant-table-header") as HTMLElement;
      const headerH = header?.offsetHeight ?? 41;
      setBodyHeight(el.clientHeight - headerH);
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    update();
    return () => observer.disconnect();
  }, []);

  // 현재 페이지 데이터만 슬라이싱
  const pagedData = data.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // Default expanded row render
  const defaultExpandedRowRender = (record: any) => (
    <ExpandedContent>{record.fullContent ?? JSON.stringify(record)}</ExpandedContent>
  );

  // Row selection config
  const rowSelection: TableProps<any>["rowSelection"] | undefined = selectable
    ? {
        selectedRowKeys,
        onChange: (keys, rows) => {
          setSelectedRowKeys(keys);
          onSelectionChange?.(keys, rows);
        },
        columnWidth: 48,
      }
    : undefined;

  // Expandable config
  const expandableConfig = expandable
    ? {
        expandedRowRender: expandedRowRender || defaultExpandedRowRender,
        expandedRowKeys,
        onExpandedRowsChange: (keys: readonly React.Key[]) =>
          setExpandedRowKeys(keys as string[]),
        showExpandColumn: false,
        expandIcon: () => null,
      }
    : undefined;

  // Row class name
  const getRowClassName = (record: any, index: number) => {
    let className = "";
    if (selectedRowKeys.includes(record.key)) {
      className += "ant-table-row-selected ";
    }
    if (customRowClassName) {
      className += customRowClassName(record, index);
    }
    return className.trim();
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Table: {
            headerBg: "#f4f5f9",
            headerColor: "#8a949e",
            rowHoverBg: "rgba(0, 145, 120, 0.03)",
            borderColor: "#e6e8ea",
          },
          Checkbox: {
            colorPrimary: "#009178",
            colorPrimaryHover: "#009178",
            borderRadiusSM: 6,
          },
          Pagination: {
            colorPrimary: "#009178",
            colorPrimaryHover: "#007460",
            colorPrimaryBorder: "#009178",
          },
        },
      }}
    >
      <TableWrapper>
        <div ref={tableAreaRef} style={{ flex: 1, minHeight: 0 }}>
          <Table
            columns={columns}
            dataSource={pagedData}
            expandable={expandableConfig}
            rowSelection={rowSelection}
            pagination={false}
            scroll={{ y: bodyHeight }}
            rowClassName={getRowClassName}
          />
        </div>
        <PaginationBar>
          <span className="total-text">
            {`${(currentPage - 1) * pageSize + 1}–${Math.min(
              currentPage * pageSize,
              data.length,
            )} / 총 ${data.length}개`}
          </span>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={data.length}
            showSizeChanger={false}
            onChange={(page) => {
              setCurrentPage(page);
              setExpandedRowKeys([]);
            }}
          />
        </PaginationBar>
      </TableWrapper>
    </ConfigProvider>
  );
}

export type { ExpandableTableProps };