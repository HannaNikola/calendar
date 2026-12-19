"use client";

import { TodoListPage } from "@/app/components_Task/TodoListPage";

export default function Task() {
  return (
    <div className="flex w-full h-full flex-col px-2">
      <TodoListPage filter="all" />
    </div>
  );
}
