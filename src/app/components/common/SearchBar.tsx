import { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import {
  ChevronDown,
  Grip,
  Search,
  Funnel,
  ArrowUpDown,
  Tag,
  Hourglass,
  Settings2,
  Clock,
  Calendar,
  X,
} from "lucide-react";
import DatePicker from "./DatePicker";

const Container = styled.div<{ $isExpanded: boolean }>`
  width: 100%;
  background-color: #ffffff;
  padding: ${(props) =>
    props.$isExpanded ? "12px 16px 16px" : "12px 16px"};
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.$isExpanded ? "12px" : "0")};
  border-radius: 8px;
  border: 1px solid #e6e8ea;
  box-shadow:
    0px -2px 4px 0px rgba(0, 0, 0, 0.04),
    2px 4px 12px 0px rgba(0, 0, 0, 0.12);
  transition: all 0.3s ease;
`;

const TopSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

// 드롭다운 래퍼
const DropdownWrapper = styled.div`
  position: relative;
`;

const DropdownButton = styled.button<{
  $hasIcon?: boolean;
  $isOpen?: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: transparent;
  border: none;
  font-size: 12px;
  color: #58616a;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    color: #009178;
  }

  .icon {
    width: 18px;
    height: 18px;
    color: #6b7280;
  }

  .chevron {
    width: 16px;
    height: 16px;
    color: #9ca3af;
    transition: transform 0.2s;
    transform: ${(props) =>
      props.$isOpen ? "rotate(180deg)" : "rotate(0deg)"};
  }
`;

const DropdownMenu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  background-color: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  min-width: 140px;
  z-index: 1000;
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  overflow: hidden;
`;

const DropdownItem = styled.button<{ $isSelected?: boolean }>`
  width: 100%;
  padding: 10px 16px;
  text-align: left;
  background-color: ${(props) =>
    props.$isSelected ? "#F9FAFB" : "#FFFFFF"};
  border: none;
  font-size: 12px;
  color: ${(props) =>
    props.$isSelected ? "#009178" : "#58616A"};
  cursor: pointer;
  transition: all 0.2s;
  font-weight: ${(props) =>
    props.$isSelected ? "500" : "400"};

  &:hover {
    background-color: #f9fafb;
    color: #009178;
  }
`;

const SearchGroupSection = styled.div<{
  $isExpanded: boolean;
}>`
  display: ${(props) => (!props.$isExpanded ? "flex" : "none")};
  width: 100%;
  opacity: ${(props) => (!props.$isExpanded ? "1" : "0")};
  transition: all 0.3s ease;
`;

// 검색 그룹 (검색 + 필터 + 버튼이 하나로 합쳐진 형태) - 기본 상태
const SearchGroup = styled.div`
  display: flex;
  align-items: center;
  background-color: #f4f5f9;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.2s;
  height: 32px;
  flex: initial;

  &:focus-within {
    border-color: #009178;
    background-color: #ffffff;
  }
`;

const SearchInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  padding-left: 12px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0 12px;
  background-color: transparent;
  border: none;
  font-size: 12px;
  color: #1f2937;
  outline: none;

  &::placeholder {
    color: #b1b8be;
  }
`;

const SearchIcon = styled(Search)`
  width: 12px;
  height: 12px;
  color: #6d7882;
  flex-shrink: 0;
  margin-left: 12px;
`;

const FilterButton = styled.button<{ $isActive?: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0px 12px;
  background-color: ${(props) =>
    props.$isActive
      ? "rgba(0, 145, 120, 0.08)"
      : "transparent"};
  border: none;
  border-left: 1px solid #e6e8ea;
  font-size: 12px;
  color: ${(props) =>
    props.$isActive ? "#009178" : "#6b7280"};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  height: 100%;

  &:hover {
    color: #009178;
    background-color: rgba(0, 145, 120, 0.04);
  }

  .icon {
    width: 16px;
    height: 16px;
  }

  .chevron {
    width: 12px;
    height: 12px;
    transition: transform 0.2s;
    transform: ${(props) =>
      props.$isActive ? "rotate(180deg)" : "rotate(0deg)"};
  }
`;

const SearchButton = styled.button<{ $isExpanded?: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: ${(props) =>
    props.$isExpanded ? "4px" : "99px"};
  background-color: #262b45;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
  margin: 0;

  &:hover {
    background-color: #1a252f;
  }

  .icon {
    width: 16px;
    height: 16px;
    color: #ffffff;
  }
`;

// 확장된 검색 입력 섹션 (중간에 위치)
const ExpandedSearchSection = styled.div<{
  $isExpanded: boolean;
}>`
  display: ${(props) => (props.$isExpanded ? "flex" : "none")};
  width: 100%;
  opacity: ${(props) => (props.$isExpanded ? "1" : "0")};
  transition: all 0.3s ease;
`;

const ExpandedSearchGroup = styled.div`
  display: flex;
  align-items: center;
  background-color: #f4f5f9;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 99px;
  overflow: hidden;
  height: 36px;
  width: 100%;

  &:focus-within {
    border-color: #009178;
    background-color: #ffffff;
  }
`;

// 필터 확장 영역
const FilterSection = styled.div<{ $isExpanded: boolean }>`
  display: ${(props) => (props.$isExpanded ? "flex" : "none")};
  flex-direction: row;
  align-items: center;
  gap: 12px;
  opacity: ${(props) => (props.$isExpanded ? "1" : "0")};
  transition: all 0.3s ease;
  justify-content: space-between;
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const FilterSubSection = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

const FilterSelect = styled.div`
  position: relative;
`;

const FilterSelectButton = styled.button<{ $isOpen?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background-color: #ffffff;
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 12px;
  color: #58616a;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  min-width: 100px;
  height: 32px;

  &:hover {
    background-color: #f4f5f9;
  }

  .label {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 1;
  }

  .icon {
    width: 12px;
    height: 12px;
    color: #6d7882;
  }

  .chevron {
    width: 12px;
    height: 12px;
    color: #464c53;
    transition: transform 0.2s;
    transform: ${(props) =>
      props.$isOpen ? "rotate(180deg)" : "rotate(0deg)"};
  }
`;

const Divider = styled.div`
  width: 1px;
  height: 32px;
  background-color: #e6e8ea;
`;

const CloseButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 99px;
  background-color: #ffffff;
  border: 1px solid #e6e8ea;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    background-color: #f4f5f9;
  }

  .icon {
    width: 16px;
    height: 16px;
    color: #6d7882;
  }
`;

const SortButton = styled.button<{ $isOpen?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background-color: #ffffff;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  color: #58616a;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  height: 32px;

  &:hover {
    background-color: #f4f5f9;
  }

  .icon {
    width: 12px;
    height: 12px;
    color: #6d7882;
  }

  .chevron {
    width: 12px;
    height: 12px;
    color: #6d7882;
    transition: transform 0.2s;
    transform: ${(props) =>
      props.$isOpen ? "rotate(180deg)" : "rotate(0deg)"};
  }
`;

const CountButton = styled(SortButton)``;

const DateRangeWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export interface SearchBarProps {
  leftContent?: React.ReactNode;
  sortOptions?: { value: string; label: string }[];
  countOptions?: { value: number; label: string }[];
  showFilter?: boolean;
  filterLabel?: string;
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  onSortChange?: (value: string) => void;
  onCountChange?: (value: number) => void;
  onFilterClick?: () => void;
}

export default function SearchBar({
  leftContent,
  sortOptions = [
    { value: "latest", label: "최신순" },
    { value: "oldest", label: "오래된순" },
    { value: "name", label: "이름순" },
  ],
  countOptions = [
    { value: 10, label: "10개" },
    { value: 20, label: "20개" },
    { value: 50, label: "50개" },
    { value: 100, label: "100개" },
  ],
  showFilter = true,
  filterLabel = "필터",
  searchPlaceholder = "검색어를 입력해주세요.",
  onSearch,
  onSortChange,
  onCountChange,
  onFilterClick,
}: SearchBarProps) {
  const [searchValue, setSearchValue] = useState("");
  const [selectedSort, setSelectedSort] = useState(
    sortOptions[0].value,
  );
  const [selectedCount, setSelectedCount] = useState(
    countOptions[0].value,
  );
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isCountOpen, setIsCountOpen] = useState(false);
  const [isFilterExpanded, setIsFilterExpanded] =
    useState(false);
  const [selectedTag, setSelectedTag] = useState("전체");
  const [selectedStatus, setSelectedStatus] = useState("전체");
  const [selectedSetting, setSelectedSetting] =
    useState("전체");
  const [selectedPeriod, setSelectedPeriod] = useState("전체");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const sortRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef(null);
  const inputRefExpanded = useRef(null);

  const handleSearch = () => {
    onSearch?.(searchValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSortChange = (value: string) => {
    setSelectedSort(value);
    setIsSortOpen(false);
    onSortChange?.(value);
  };

  const handleCountChange = (value: number) => {
    setSelectedCount(value);
    setIsCountOpen(false);
    onCountChange?.(value);
  };

  const handleDateRangeChange = (
    start: Date | null,
    end: Date | null,
  ) => {
    setStartDate(start);
    setEndDate(end);
    console.log("Date range changed:", { start, end });
  };

  const handleFilterToggle = () => {
    setIsFilterExpanded(!isFilterExpanded);
    onFilterClick?.();
    setTimeout(() => {
      if (!isFilterExpanded) {
        inputRefExpanded.current?.focus();
      } else {
        inputRef.current?.focus();
      }
    }, 100);
  };

  const handleClearFilters = () => {
    setIsFilterExpanded(false);
    setSelectedTag("전체");
    setSelectedStatus("전체");
    setSelectedSetting("전체");
    setSelectedPeriod("전체");
    setStartDate(null);
    setEndDate(null);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sortRef.current &&
        !sortRef.current.contains(event.target as Node)
      ) {
        setIsSortOpen(false);
      }
      if (
        countRef.current &&
        !countRef.current.contains(event.target as Node)
      ) {
        setIsCountOpen(false);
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

  return (
    <Container $isExpanded={isFilterExpanded}>
      <TopSection>
        <LeftSection>{leftContent}</LeftSection>

        <RightSection>
          {/* 정렬 드롭다운 */}
          <DropdownWrapper ref={sortRef}>
            <SortButton
              onClick={() => setIsSortOpen(!isSortOpen)}
              $isOpen={isSortOpen}
            >
              <ArrowUpDown className="icon" />
              {
                sortOptions.find(
                  (opt) => opt.value === selectedSort,
                )?.label
              }
              <ChevronDown className="chevron" />
            </SortButton>
            <DropdownMenu $isOpen={isSortOpen}>
              {sortOptions.map((opt) => (
                <DropdownItem
                  key={opt.value}
                  onClick={() => handleSortChange(opt.value)}
                  $isSelected={opt.value === selectedSort}
                >
                  {opt.label}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </DropdownWrapper>

          {/* 개수 드롭다운 */}
          <DropdownWrapper ref={countRef}>
            <CountButton
              $hasIcon
              onClick={() => setIsCountOpen(!isCountOpen)}
              $isOpen={isCountOpen}
            >
              <Grip className="icon" />
              {
                countOptions.find(
                  (opt) => opt.value === selectedCount,
                )?.label
              }
              <ChevronDown className="chevron" />
            </CountButton>
            <DropdownMenu $isOpen={isCountOpen}>
              {countOptions.map((opt) => (
                <DropdownItem
                  key={opt.value}
                  onClick={() => handleCountChange(opt.value)}
                  $isSelected={opt.value === selectedCount}
                >
                  {opt.label}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </DropdownWrapper>

          {/* 닫기 버튼 (확장된 상태에서만 표시) */}
          {isFilterExpanded && (
            <CloseButton onClick={handleClearFilters}>
              <X className="icon" />
            </CloseButton>
          )}

          {/* 검색 입력 - 필터 접힌 상태 */}

          <SearchGroupSection $isExpanded={isFilterExpanded}>
            <SearchGroup>
              <SearchIcon />
              <SearchInput
                ref={inputRef}
                type="text"
                placeholder={searchPlaceholder}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />

              {/* 필터 버튼 */}
              {showFilter && (
                <FilterButton
                  onClick={handleFilterToggle}
                  $isActive={isFilterExpanded}
                >
                  <Funnel className="icon" />
                  {filterLabel}
                  <ChevronDown className="chevron" />
                </FilterButton>
              )}

              {/* 검색 버튼 */}
              <SearchButton onClick={handleSearch}>
                <Search className="icon" />
              </SearchButton>
            </SearchGroup>
          </SearchGroupSection>
        </RightSection>
      </TopSection>

      {/* 확장된 검색 입력 (중간 위치) */}
      <ExpandedSearchSection $isExpanded={isFilterExpanded}>
        <ExpandedSearchGroup>
          <SearchIcon />
          <SearchInput
            ref={inputRefExpanded}
            type="text"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </ExpandedSearchGroup>
      </ExpandedSearchSection>

      {/* 필터 확장 영역 */}
      <FilterSection $isExpanded={isFilterExpanded}>
        <FilterSubSection>
          <FilterGroup>
            <FilterSelect>
              <FilterSelectButton>
                <div className="label">
                  <Tag className="icon" />
                  {selectedTag}
                </div>
                <ChevronDown className="chevron" />
              </FilterSelectButton>
            </FilterSelect>

            <FilterSelect>
              <FilterSelectButton>
                <div className="label">
                  <Hourglass className="icon" />
                  {selectedStatus}
                </div>
                <ChevronDown className="chevron" />
              </FilterSelectButton>
            </FilterSelect>

            <FilterSelect>
              <FilterSelectButton>
                <div className="label">
                  <Settings2 className="icon" />
                  {selectedSetting}
                </div>
                <ChevronDown className="chevron" />
              </FilterSelectButton>
            </FilterSelect>
          </FilterGroup>

          <Divider />

          <DateRangeWrapper>
            <FilterSelect>
              <FilterSelectButton style={{ width: "112px" }}>
                <div className="label">
                  <Clock className="icon" />
                  {selectedPeriod}
                </div>
                <ChevronDown className="chevron" />
              </FilterSelectButton>
            </FilterSelect>

            <DatePicker
              mode="range"
              startDate={startDate}
              endDate={endDate}
              onRangeChange={handleDateRangeChange}
              startPlaceholder="시작일"
              endPlaceholder="종료일"
            />
          </DateRangeWrapper>
        </FilterSubSection>

        <SearchButton
          onClick={handleSearch}
          $isExpanded={isFilterExpanded}
        >
          <Search className="icon" />
        </SearchButton>
      </FilterSection>
    </Container>
  );
}