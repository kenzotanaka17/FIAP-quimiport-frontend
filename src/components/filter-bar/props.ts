import type { SelectOption } from '@/components/ui';

export interface FilterBarProps {
  title?: string;
  searchLabel: string;
  searchName: string;
  searchPlaceholder: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  filterLabel: string;
  filterName: string;
  filterPlaceholder?: string;
  filterOptions: SelectOption[];
  filterValue: string;
  onFilterChange: (value: string) => void;
}
