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

  const {
    selectMode,
    selectedSet,
    selectedIds,
    allSelected,
    toggle,
    toggleAll,
    clear,
    exit,
  } = useTodoSelection(pageItems);

  useEffect(() => {
    clear();
  }, [page, clear]);

  const handleDeleteSelected = async () => {
    try {
      await dispatch(deleteManyTodosApi(selectedIds)).unwrap();
      exit();
    } catch {
      // ошибку показывает тост
    }
  };

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <SelectionToolbar
        selectMode={selectMode}
        allSelected={allSelected}
        selectedCount={selectedIds.length}
        total={pageItems.length}
        onToggleAll={toggleAll}
        onCancel={exit}
        onDelete={handleDeleteSelected}
      />

      <ul className="flex w-full flex-1 flex-col">
        {pageItems.map((item) => (
          <TaskItem
            key={item._id}
            item={item}
            selectable={selectMode}
            checked={selectedSet.has(item._id)}
            onToggle={toggle}
          />
        ))}
      </ul>

      <div className="mt-auto flex shrink-0 items-center justify-center gap-3 pt-2">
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
    </div>
  );
};
