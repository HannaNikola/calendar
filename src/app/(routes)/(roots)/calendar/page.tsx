"use client";
import { CalendarEl } from "@/app/components_Calendar/Calendar";
import { Tasklistsection } from "@/app/components_Calendar/Tasklistsection";
import { useScreenType } from "@/app/hooks/useScreenType";

export default function Calendar() {
  const screenType = useScreenType();

  return (
    <div className="flex w-full flex-col lg:flex-row">
      <div className="min-w-0 flex-1">
        <CalendarEl />
      </div>

      {screenType === "desktop" && (
        <div
          className="ml-auto hidden w-[280px] shrink-0 overflow-y-auto lg:block"
          style={{ height: "calc(100dvh - 60px - 16px)" }}
        >
          <Tasklistsection />
        </div>
      )}
    </div>
  );
}
