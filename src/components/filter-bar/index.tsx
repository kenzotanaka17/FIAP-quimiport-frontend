import { Input, Select } from '@/components/ui';
import type { FilterBarProps } from './props';
import {
  FilterBarContainer,
  FilterBarTitle,
  FilterFields,
} from './styles';

export function FilterBar({
  title,
  searchLabel,
  searchName,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  filterLabel,
  filterName,
  filterPlaceholder,
  filterOptions,
  filterValue,
  onFilterChange,
}: FilterBarProps) {
  return (
    <FilterBarContainer>
      {title && <FilterBarTitle>{title}</FilterBarTitle>}
      <FilterFields>
        <Input
          label={searchLabel}
          name={searchName}
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <Select
          label={filterLabel}
          name={filterName}
          placeholder={filterPlaceholder}
          options={filterOptions}
          value={filterValue}
          onChange={(event) => onFilterChange(event.target.value)}
        />
      </FilterFields>
    </FilterBarContainer>
  );
}
