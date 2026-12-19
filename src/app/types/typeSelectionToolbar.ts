export type SelectionToolbarProps = {
  allSelected: boolean;
  selectedCount: number;
  total: number;
  onToggleAll: () => void;
  onDelete: () => void;
};