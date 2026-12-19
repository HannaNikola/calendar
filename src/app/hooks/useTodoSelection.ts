import { useCallback, useMemo, useState } from "react";


export function useTodoSelection(visibleTodos: { _id: string }[]) {
  const [selectedSet, setSelectedSet] = useState<Set<string>>(new Set());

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

  const toggleAll = useCallback(() => {
    setSelectedSet(allSelected ? new Set() : new Set(visibleIds));
  }, [allSelected, visibleIds]);

  
  const clear = useCallback(() => {
    setSelectedSet((prev) => (prev.size === 0 ? prev : new Set()));
  }, []);

  return { selectedSet, selectedIds, allSelected, toggle, toggleAll, clear };
}






