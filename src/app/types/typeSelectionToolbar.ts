export type SelectionToolbarProps = {
  allSelected: boolean;
  selectedCount: number;
  selectMode: boolean;  
  total: number;
  onToggleAll: () => void;
  onDelete: () => void;
  onCancel: () => void;
  
};

