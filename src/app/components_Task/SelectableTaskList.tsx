"use client";

import { useDispatch } from "react-redux";
import { CalendarTodo } from "../types/typesTodoApi";
import { AppDispatch } from "../store/store";
import { usePagination } from "../hooks/usePagination";
import { useTodoSelection } from "../hooks/useTodoSelection";
import { useEffect } from "react";
import { deleteManyTodosApi } from "../api/todoApi";
import { SelectionToolbar } from "./SelectionToolbar";
import { TaskItem } from "./TaskItem";
import { Button } from "../shared/ui/Button";

const PAGE_SIZE = 10;

export const SelectableTaskList = ({ todos }: { todos: CalendarTodo[] }) => {
  const dispatch = useDispatch<AppDispatch>();

  const { page, setPage, totalPages, pageItems } = usePagination(
    todos,
    PAGE_SIZE,
  );

  const { selectedSet, selectedIds, allSelected, toggle, toggleAll, clear } =
    useTodoSelection(pageItems);

  useEffect(() => {
    clear();
  }, [page, clear]);

  const handleDeleteSelected = async () => {
    try {
      await dispatch(deleteManyTodosApi(selectedIds)).unwrap();
      clear();
    } catch {
      // ошибку показывает тост
    }
  };

  return (
    <>
      <SelectionToolbar
        allSelected={allSelected}
        selectedCount={selectedIds.length}
        total={pageItems.length}
        onToggleAll={toggleAll}
        onDelete={handleDeleteSelected}
      />

      <ul className="flex w-full flex-col">
        {pageItems.map((item) => (
          <TaskItem
            key={item._id}
            item={item}
            selectable
            checked={selectedSet.has(item._id)}
            onToggle={toggle}
          />
        ))}
      </ul>

      {totalPages > 1 && (
        <div className="mt-2 flex items-center justify-center gap-3">
          <Button
            variant="default"
            size="default"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </Button>
          <span className="text-small">
            {page} / {totalPages}
          </span>
          <Button
            variant="default"
            size="default"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </>
  );
};
