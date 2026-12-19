"use client";

import Link from "next/link";
import { Cog } from "lucide-react";
import { CalendarDays } from "lucide-react";
import { BookOpenCheck } from "lucide-react";
import { AdaptiveProps } from "../types/typesAdaptive";
import { useScreenType } from "../hooks/useScreenType";
import { usePathname } from "next/navigation";
import EddEventButton from "../shared/components/EddEventButton";

export default function Navbar({
  onSettingsClick,
  isSettingsOpen,
}: AdaptiveProps) {
  const screenType = useScreenType();
  const pathname = usePathname();

  const isWide = screenType === "tabletWide" || screenType === "desktop";

  const baseButton = isWide
    ? `flex flex-none items-center justify-center gap-2
       px-4 py-2 h-[40px]
       rounded-4xl shadow-sm transition-colors duration-300`
    : `flex flex-1 min-w-0 items-center justify-center gap-1 sm:gap-2
       px-1 min-[420px]:px-2 sm:px-4 py-2 md:h-[40px] overflow-hidden
       rounded-4xl shadow-sm transition-colors duration-300`;

  const activeClass = "bg-grey-button";
  const idleClass = "bg-navbar-button hover:bg-navbar-button-hover";

  const getLinkClass = (href: string) =>
    `${baseButton} ${pathname.startsWith(href) ? activeClass : idleClass}`;

  const settingsClass = `${baseButton} ${
    isSettingsOpen ? activeClass : idleClass
  }`;

  const labelClass = isWide
    ? "whitespace-nowrap text-main text-sm"
    : "hidden min-[420px]:inline min-w-0 truncate text-main text-[11px] sm:text-sm";

  return (
    <div
      className={`flex items-center gap-1 sm:gap-2 ${
        isWide ? "w-auto" : "w-full px-2 sm:px-4"
      }`}
    >
      <nav
        className={`flex gap-1 sm:gap-2 ${
          isWide ? "flex-none" : "flex-[2] min-w-0"
        }`}
      >
        <Link
          href="/calendar"
          aria-label="Calendar"
          className={getLinkClass("/calendar")}
        >
          <CalendarDays size={18} className="shrink-0" />
          <span className={labelClass}>Calendar</span>
        </Link>

        <Link
          href="/task"
          aria-label="Your Task"
          className={getLinkClass("/task")}
        >
          <BookOpenCheck size={18} className="shrink-0" />
          <span className={labelClass}>Your Task</span>
        </Link>
      </nav>

      <button
        onClick={onSettingsClick}
        aria-label="Settings"
        className={settingsClass}
      >
        <Cog size={18} className="shrink-0" />
        <span className={labelClass}>Settings</span>
      </button>

      {(screenType === "mobail" || screenType === "tablet") && (
        <div className="flex shrink-0 items-center lg:hidden">
          <EddEventButton />
        </div>
      )}
    </div>
  );
}
