"use client";

import { AddTodoButton } from "@/app/components_Task/AddTaskButton";
import TaskNavigation from "@/app/components_Task/TaskNavigation";
import { RootState } from "@/app/store/store";
import { useSelector } from "react-redux";

export default function TaskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  function dispatch(arg0: {
    payload: undefined;
    type: "modalElement/closeElementModal";
  }) {
    throw new Error("Function not implemented.");
  }
  const { isOpen, type } = useSelector((state: RootState) => state.modal);

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col ">
      <div className="mb-4 flex flex-row justify-center gap-5">
        <TaskNavigation />
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        <AddTodoButton />
        {children}
      </div>
    </div>
  );
}
