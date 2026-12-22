import { useCallback, useMemo, useState } from "react";

export function useTodoSelection(visibleTodos: { _id: string }[]) {
  const [selectedSet, setSelectedSet] = useState<Set<string>>(new Set());
  const [selectMode, setSelectMode] = useState(false);

  const visibleIds = useMemo(
    () => visibleTodos.map((t) => t._id),
    [visibleTodos],
  );

  const selectedIds = useMemo(
    () => visibleIds.filter((id) => selectedSet.has(id)),
    [visibleIds, selectedSet],
  );

  const allSelected =
    visibleIds.length > 0 && selectedIds.length === visibleIds.length;

  const toggle = useCallback((id: string) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setSelectedSet((prev) => (prev.size === 0 ? prev : new Set()));
  }, []);

  const exit = useCallback(() => {
    setSelectMode(false);
    clear();
  }, [clear]);

  const toggleAll = useCallback(() => {
    if (!selectMode) {
      setSelectMode(true);
      setSelectedSet(new Set(visibleIds));
    } else if (allSelected) {
      exit();
    } else {
      setSelectedSet(new Set(visibleIds));
    }
  }, [selectMode, allSelected, visibleIds, exit]);

  return {
    selectMode,
    selectedSet,
    selectedIds,
    allSelected,
    toggle,
    toggleAll,
    clear,
    exit,
  };
}
