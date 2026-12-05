"use client";

import Link from "next/link";
import { Cog } from "lucide-react";
import { CalendarDays } from "lucide-react";
import { BookOpenCheck } from "lucide-react";
import EddEventButton from "./EddEventButton";
import { AdaptiveProps } from "../types/typesAdaptive";
import { useScreenType } from "../hooks/useScreenType";
import { usePathname } from "next/navigation";

export default function Navbar({
  onSettingsClick,
  isSettingsOpen,
}: AdaptiveProps) {
  const screenType = useScreenType();
  const pathname = usePathname();

  const getLinkClass = (href: string) => {
    const isActive = pathname.startsWith(href);

    return `flex flex-1 items-center px-4 py-2 md:h-[40px]  
       rounded-4xl shadow-sm sm:transition-colors sm:duration-300 ${isActive ? "bg-grey-button" : "bg-navbar-button hover:bg-navbar-button-hover"} 
      `;
  };

  const settingsClass = `flex flex-1 items-center  px-2 py-2 md:h-[40px]
    px-4 rounded-4xl sm:shadow-sm sm:transition-colors sm:duration-300 ${
      isSettingsOpen
        ? "bg-grey-button"
        : "bg-navbar-button hover:bg-navbar-button-hover"
    }`;

  return (
    <div className="flex w-full justify-between gap-2">
      <nav className="flex w-full gap-2 ">
        <Link href="/calendar" className={getLinkClass("/calendar")}>
          <CalendarDays size={18} className="shrink-0 ml-1" />
          <span className="  ml-2 text-main items-center  text-sm whitespace-nowrap">
            Calendar
          </span>
        </Link>

        <Link href="/task" className={getLinkClass("/task")}>
          <BookOpenCheck size={18} className="shrink-0 ml-1" />
          <span className=" ml-2 text-main items-center  text-sm whitespace-nowrap ">
            Your Task
          </span>
        </Link>
      </nav>
      <button onClick={onSettingsClick} className={settingsClass}>
        <Cog size={18} />
        <span className="  ml-2 text-main items-center text-sm whitespace-nowrap ">
          Settings
        </span>
      </button>
      {/* {screenType === "tablet" && (
        <div className="flex max-xl:flex-1 items-center px-2 py-2 md:h-[40px]  sm:px-4 sm:bg-grey-button sm:hover:bg-gray-hover sm:rounded-4xl sm:shadow-sm sm:transition-colors sm:duration-300">
          <EddEventButton/>
        </div>
      )} */}
       {(screenType === "mobail" || screenType === "tablet" )&& (
        <div className="flex lg:hidden max-xl:flex-1 items-center  sm:px-4   ">
          <EddEventButton/>
        </div>
      )}
    </div>
  );
}













// const baseButton = `flex flex-1 min-w-0 items-center justify-center gap-1 sm:gap-2
//     px-1 min-[420px]:px-2 sm:px-4 py-2 md:h-[40px] overflow-hidden
//     rounded-4xl shadow-sm transition-colors duration-300`;

//   const activeClass = "bg-grey-button";
//   const idleClass = "bg-navbar-button hover:bg-navbar-button-hover";

//   const getLinkClass = (href: string) =>
//     `${baseButton} ${pathname.startsWith(href) ? activeClass : idleClass}`;

//   const settingsClass = `${baseButton} ${
//     isSettingsOpen ? activeClass : idleClass
//   }`;

//   // текст скрыт на самых узких экранах, дальше постепенно растёт
//   const labelClass =
//     "hidden min-[420px]:inline min-w-0 truncate text-main text-[11px] sm:text-sm";

//   return (
//     <div className="flex w-full items-center gap-1 sm:gap-2 px-2 sm:px-4">
//       <nav className="flex flex-[2] min-w-0 gap-1 sm:gap-2">
//         <Link
//           href="/calendar"
//           aria-label="Calendar"
//           className={getLinkClass("/calendar")}
//         >
//           <CalendarDays size={18} className="shrink-0" />
//           <span className={labelClass}>Calendar</span>
//         </Link>

//         <Link
//           href="/task"
//           aria-label="Your Task"
//           className={getLinkClass("/task")}
//         >
//           <BookOpenCheck size={18} className="shrink-0" />
//           <span className={labelClass}>Your Task</span>
//         </Link>
//       </nav>

//       <button
//         onClick={onSettingsClick}
//         aria-label="Settings"
//         className={settingsClass}
//       >
//         <Cog size={18} className="shrink-0" />
//         <span className={labelClass}>Settings</span>
//       </button>

//       {(screenType === "mobail" || screenType === "tablet") && (
//         <div className="flex shrink-0 items-center lg:hidden">
//           <EddEventButton />
//         </div>
//       )}
//     </div>
//   );
// }