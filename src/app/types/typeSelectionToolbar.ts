
export type SelectionToolbarProps = {
  selectMode: boolean;
  allSelected: boolean;
  selectedCount: number;
  total: number;
  onToggleAll: () => void;
  onCancel: () => void;
  onDelete: () => void;
};