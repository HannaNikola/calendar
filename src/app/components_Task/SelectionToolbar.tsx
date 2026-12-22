import { Button } from "../shared/ui/Button";
import { SelectionToolbarProps } from "../types/typeSelectionToolbar";

export const SelectionToolbar = ({
  selectMode,
  allSelected,
  selectedCount,
  total,
  onToggleAll,
  onCancel,
  onDelete,
}: SelectionToolbarProps) => {
  if (total === 0) return null;

  return (
    <div className="mb-2 flex items-center justify-between px-2">
      <label className="inline-flex items-center cursor-pointer select-none">
        <div className="relative flex items-center justify-center mr-3">
          <input
            type="checkbox"
            onClick={(e) => e.stopPropagation()}
            checked={allSelected}
            onChange={onToggleAll}
            className="peer h-[18px] w-[18px] shrink-0 cursor-pointer appearance-none rounded-[5px] border border-grey-border bg-gray-light-background transition-colors duration-150
        checked:bg-grey-button checked:border-grey-button
        focus:outline-none"
          />
          <svg
            className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.5 6.2L4.9 8.6L9.5 3.4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="text-sm font-medium text-main">Select all</span>
      </label>
      {selectedCount > 0 && (
        <Button variant="default" size="default" onClick={onDelete}>
          Delete ({selectedCount})
        </Button>
      )}
    </div>
  );
};
