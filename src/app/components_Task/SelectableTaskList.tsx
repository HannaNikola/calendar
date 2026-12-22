"use client";

import { useDispatch } from "react-redux";
import { CalendarTodo } from "../types/typesTodoApi";
import { AppDispatch } from "../store/store";
import { usePagination } from "../hooks/usePagination";
import { useTodoSelection } from "../hooks/useTodoSelection";
import { useEffect, useState } from "react";
import { deleteManyTodosApi } from "../api/todoApi";
import { SelectionToolbar } from "./SelectionToolbar";
import { TaskItem } from "./TaskItem";
import { Button } from "../shared/ui/Button";
import { ConfirmDeleteModal } from "../shared/ui/ConfirmDeleteModal";
import { AxiosError } from "axios";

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

  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    clear();
  }, [page, clear]);

  const handleDeleteSelected = async () => {
    try {
      await dispatch(deleteManyTodosApi(selectedIds)).unwrap();

      exit();
      setConfirmOpen(false);
    } catch (error) {
      console.error("Failed to delete todos:", error);
    }
  };

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <SelectionToolbar
        allSelected={allSelected}
        selectedCount={selectedIds.length}
        total={pageItems.length}
        onToggleAll={toggleAll}
        onDelete={() => setConfirmOpen(true)}
        selectMode={false}
        onCancel={exit}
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
      <ConfirmDeleteModal
        isOpen={confirmOpen}
        message={`Delete ${selectedIds.length} selected task(s)? This action cannot be undone.`}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteSelected}
      />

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
