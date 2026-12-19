import { SelectionToolbarProps } from "../types/typeSelectionToolbar";




export const SelectionToolbar = ({
  allSelected,
  selectedCount,
  total,
  onToggleAll,
  onDelete,
}: SelectionToolbarProps) => {
  if (total === 0) return null;

  return (
    <div className="mb-2 flex items-center justify-between px-2">
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input type="checkbox" checked={allSelected} onChange={onToggleAll} />
        Select all
      </label>

      {selectedCount > 0 && (
        <button onClick={onDelete}>
          Delete ({selectedCount})
        </button>
      )}
    </div>
  );
};








