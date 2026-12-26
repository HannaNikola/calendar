"use client";

import Header from "@/app/components_Calendar/Header";
import { PageWrapper } from "@/app/shared/ui/PageWrapper";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { Suspense, useState } from "react";
import { useEventHandlers } from "../../hooks/useEventHandlers";
import SmallCalendar from "../../shared/components/SmallCalendar";
import { ModalEvent } from "../../components_Calendar/ModalEvent";
import { closeElementModal } from "../../store/sharedComponent/modalReducer";
import SettingsSidebar from "../../components_SettingsSidebar/SettingsSidebar";
import Footer from "../../components_Calendar/Footer";
import { usePathname } from "next/navigation";
import { ModalTodo } from "@/app/components_Task/ModalTodo";

export const LayoutContent = ({ children, screenType }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const pathname = usePathname();
  const { type, isOpen, data } = useSelector((state: RootState) => state.modal);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const {
    handelAddEvent,
    handleDeleteEvent,
    selectedEvent,
    handelUpdateEvent,
  } = useEventHandlers();
  const mode = pathname.startsWith("/task") ? "task" : "calendar";

  return (
    <>
      <Header
        onSettingsClick={() => setSidebarOpen(true)}
        isSettingsOpen={sidebarOpen}
      />
      <main className="flex min-h-0 w-full flex-1 flex-col overflow-hidden pt-[60px] max-lg:pb-[60px]">
        <PageWrapper className="min-h-0! h-full overflow-hidden ">
          {screenType === "desktop" && (
            <div className="max-xl:hidden">
              <SmallCalendar mode={mode} />
            </div>
          )}
          {type === "event" && (
            <ModalEvent
              isOpen={isOpen}
              onClose={() => dispatch(closeElementModal())}
              slotStart={data?.slotStart ?? new Date()}
              slotEnd={
                data?.slotEnd ?? new Date(new Date().getTime() + 60 * 60 * 1000)
              }
              selectedEvent={selectedEvent}
              handelAddEvent={handelAddEvent}
              handelUpdateEvent={handelUpdateEvent}
              handleDeleteEvent={handleDeleteEvent}
            />
          )}
          {type === "todo" && (
            <ModalTodo
              isOpen={isOpen}
              onClose={() => dispatch(closeElementModal())}
            />
          )}

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <Suspense>{children}</Suspense>
          </div>
        </PageWrapper>
      </main>
      <Footer type={screenType} onSettingsClick={() => setSidebarOpen(true)} />
      <SettingsSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </>
  );
};
