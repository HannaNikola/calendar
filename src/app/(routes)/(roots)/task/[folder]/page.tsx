// app/task/[folder]/page.tsx
import { isTodoFilter } from "@/app/shared/utils/filters";
import { TodoListPage } from "@/app/components_Task/TodoListPage";
import { notFound } from "next/navigation";

export default async function TaskFolderPage({
  params,
}: {
  params: Promise<{ folder: string }>;
}) {
  const { folder } = await params;
  if (!isTodoFilter(folder) || folder === "all") notFound();

  return (
    <div className="flex w-full flex-col px-2">
      <TodoListPage key={folder} filter={folder} />
    </div>
  );
}
