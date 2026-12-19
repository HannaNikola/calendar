'use client'

import { AddTodoButton } from "@/app/components_Task/AddTaskButton";
import TaskNavigation from "@/app/components_Task/TaskNavigation";
import { RootState } from "@/app/store/store";
import { useSelector } from "react-redux";


export default function TaskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    function dispatch(arg0: { payload: undefined; type: "modalElement/closeElementModal"; }) {
        throw new Error("Function not implemented.");
    }
    const { isOpen, type } = useSelector((state: RootState) => state.modal);

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row gap-5 mb-4 justify-center">
        <TaskNavigation />
      </div>

      <div className="flex w-full flex-col px-2">
        <AddTodoButton />
        {children}
      </div>
    </div>
  );
}