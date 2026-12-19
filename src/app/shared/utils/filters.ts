import { CalendarTodo } from "../../types/typesTodoApi";



export const todoFilters = {
  all: (t: CalendarTodo) => !t.isCompletedTask,
  favorite: (t: CalendarTodo) => !!t.isImportant,
  completed: (t: CalendarTodo) => !!t.isCompletedTask,
} as const;

export type TodoFilter = keyof typeof todoFilters;

export const isTodoFilter = (value: string): value is TodoFilter =>
  Object.hasOwn(todoFilters, value);