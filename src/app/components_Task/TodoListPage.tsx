"use client";

import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { selectFilterResult } from "../store/filters/selector";
import { CalendarTodo } from "../types/typesTodoApi";
import { useMemo } from "react";
import { SelectableTaskList } from "./SelectableTaskList";
import { TodoFilter, todoFilters } from "../shared/utils/filters";

export const TodoListPage = ({ filter }: { filter: TodoFilter }) => {
  const { todos, status } = useSelector((state: RootState) => state.todo);
  const query = useSelector((state: RootState) => state.filter.query);
  const entity = useSelector((state: RootState) => state.filter.entity);
  const queryResult = useSelector(selectFilterResult);

  const visibleTodos = useMemo(() => {
   
    const source: CalendarTodo[] = query
      ? entity === "todo"
        ? (queryResult as CalendarTodo[])
        : []
      : todos;

    return source
      .filter(todoFilters[filter]) 
      .sort((a, b) => Number(b.isImportant) - Number(a.isImportant));
  }, [query, entity, queryResult, todos, filter]);

  
  const isInitialLoading =
    (status === "idle" || status === "loading") && todos.length === 0;

  if (isInitialLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-dashed border-blue-400 border-t-transparent" />
      </div>
    );
  }

  if (visibleTodos.length === 0) {
    return <p className="text-h2 pt-10 text-center">No task for you</p>;
  }

  return (
     <div className="flex min-h-0 w-full flex-1 flex-col">
      <SelectableTaskList todos={visibleTodos} />
    </div>
  );
};
