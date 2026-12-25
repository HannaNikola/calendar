"use client";
import { CalendarEl } from "@/app/components_Calendar/Calendar";
import { Tasklistsection } from "@/app/components_Calendar/Tasklistsection";
import { useScreenType } from "@/app/hooks/useScreenType";

export default function Calendar() {
  const screenType = useScreenType();

//     return (
//       <div className="flex h-full w-full flex-col lg:flex-row">
//         <div className="flex h-full min-w-0 flex-1 flex-col overflow-y-auto">
//           <CalendarEl />
//         </div>

//         {(screenType === "desktop") && (
//           <div className="hidden lg:block h-full w-[260px] shrink-0 ml-auto">
//             <Tasklistsection />
//           </div>
//         )}
//       </div>
//     );
//   }



  return (
  <div className="flex h-full w-full flex-col lg:flex-row">
    <div className="flex h-full min-w-0 flex-1 flex-col  ">
      <CalendarEl />
    </div>

    {screenType === "desktop" && (
      <div className="ml-auto hidden  h-[calc(100dvh-64px)] min-h-0 w-[280px] shrink-0  lg:block">
        <Tasklistsection />
      </div>
    )}
  </div>
);
}




