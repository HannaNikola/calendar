import { useEffect, useState } from "react";
import { TypesAdaptive } from "../types/typesAdaptive";

export const useScreenType = (): TypesAdaptive => {
  const [screenType, setScreenType] = useState<TypesAdaptive>("desktop");

  useEffect(() => {
    const updateScreenType = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScreenType("mobail");
      } else if (width < 768) {
        return setScreenType("tablet");
      } else if (width < 1024) {
        setScreenType("tabletWide");
      } else {
        setScreenType("desktop");
      }
    };
    updateScreenType();
    window.addEventListener("resize", updateScreenType);

    return () => window.removeEventListener("resize", updateScreenType);
  }, []);
  return screenType;
};






// const getLinkClass = (href: string) => {
//   const isActive = pathname.startsWith(href);

//   return `flex flex-1 min-w-0 items-center px-1 sm:px-4 py-2 md:h-[40px]
//     rounded-4xl shadow-sm transition-colors duration-300
//     ${
//       isActive
//         ? "bg-grey-button"
//         : "bg-navbar-button hover:bg-navbar-button-hover"
//     }`;
// };

// const settingsClass = `flex flex-1 min-w-0 items-center px-1 sm:px-4 py-2 md:h-[40px]
//   rounded-4xl shadow-sm transition-colors duration-300
//   ${
//     isSettingsOpen
//       ? "bg-grey-button"
//       : "bg-navbar-button hover:bg-navbar-button-hover"
//   }`;

// return (
//   <div className="flex w-full min-w-0 justify-between gap-1 sm:gap-2">
//     <nav className="flex flex-1 min-w-0 gap-1 sm:gap-2">
//       <Link href="/calendar" className={getLinkClass("/calendar")}>
//         <CalendarDays size={18} className="shrink-0 ml-1" />
//         <span className="ml-1 sm:ml-2 text-main text-xs sm:text-sm whitespace-nowrap">
//           Calendar
//         </span>
//       </Link>

//       <Link href="/task" className={getLinkClass("/task")}>
//         <BookOpenCheck size={18} className="shrink-0 ml-1" />
//         <span className="ml-1 sm:ml-2 text-main text-xs sm:text-sm whitespace-nowrap">
//           Your Task
//         </span>
//       </Link>
//     </nav>

//     <button onClick={onSettingsClick} className={settingsClass}>
//       <Cog size={18} className="shrink-0" />
//       <span className="ml-1 sm:ml-2 text-main text-xs sm:text-sm whitespace-nowrap">
//         Settings
//       </span>
//     </button>

//     {(screenType === "mobail" || screenType === "tablet") && (
//       <div className="flex shrink-0 items-center lg:hidden">
//         <EddEventButton />
//       </div>
//     )}
//   </div>
// );}