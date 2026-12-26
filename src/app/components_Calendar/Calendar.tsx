"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import multiMonthPlugin from "@fullcalendar/multimonth";
import listPlugin from "@fullcalendar/list";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { useEventHandlers } from "../hooks/useEventHandlers";
import { EventClickArg, EventDropArg } from "@fullcalendar/core/index.js";
import tippy from "tippy.js";
import { useScreenType } from "../hooks/useScreenType";
import { useCalendarLayout } from "../hooks/useCalendarLayout";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { openElementModal } from "../store/sharedComponent/modalReducer";
import { useTodoHandlers } from "../hooks/useTodoHandlers";

type FullCalendarType = InstanceType<typeof FullCalendar>;

export const CalendarEl = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { events, status } = useSelector((state: RootState) => state.eventData);

  const { todos } = useSelector((state: RootState) => state.todo);

  const screenType = useScreenType();

  const { handleSelectEvent, handleSlotAction, handelUpdateEvent } =
    useEventHandlers();
  const { handelUpdateTodo } = useTodoHandlers();

  const [showLoader, setShowLoader] = useState(false);

  const calendarRef = useRef<FullCalendarType | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const { adjustCalendarLayout, isMobileWidth, calendarClasses } =
    useCalendarLayout(calendarRef, containerRef, screenType);

  const [slotData, setSlotData] = useState<{
    slotStart: Date | null;
    slotEnd: Date | null;
  }>({
    slotStart: null,
    slotEnd: null,
  });

  useEffect(() => {
    const date = searchParams.get("date");
    const view = searchParams.get("view");

    if (!date || view !== "day") return;

    const calendarApi = calendarRef.current?.getApi();

    if (!calendarApi) return;

    const selectedDate = new Date(`${date}T12:00:00`);

    if (Number.isNaN(selectedDate.getTime())) return;

    calendarApi.changeView("timeGridDay", selectedDate);

    router.replace(pathname, { scroll: false });
  }, [searchParams, router, pathname]);

  useEffect(() => {
    if (status === "loading") {
      const timeout = setTimeout(() => setShowLoader(true), 1000);

      return () => clearTimeout(timeout);
    }

    setShowLoader(false);
  }, [status]);

  const parsedEvents = useMemo(
    () =>
      events.map((event) => ({
        ...event,
        id: event._id,

        start: event.start ? new Date(event.start) : new Date(),
        end: event.end ? new Date(event.end) : new Date(),
        allDay: event.allDay ?? false,

        extendedProps: {
          todoID: event.todoIds,
          isCompletedTask: event.isCompletedTask,
        },
      })),
    [events],
  );

  const parsedTodos = useMemo(
    () =>
      todos
        .filter((todo) => todo.end && !todo.isCompletedTask)
        .map((todo) => ({
          id: `todo-${todo._id}`,
          title: todo.title,

          start: new Date(todo.end!),
          allDay: false,
          display: "block" as const,

          durationEditable: false,

          backgroundColor: todo.isOverdue ? "#FCA5A5" : "#DDF2D1",
          borderColor: todo.isOverdue ? "#FCA5A5" : "#DDF2D1",
          textColor: "#333333",

          extendedProps: {
            type: "task",
            todoID: todo._id,
            isOverdue: todo.isOverdue,
          },
        })),
    [todos],
  );

  const calendarItems = useMemo(
    () => [...parsedEvents, ...parsedTodos],
    [parsedEvents, parsedTodos],
  );

  const handleMouseEnter = ({ el, event }: any) => {
    const time = event.start?.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (screenType === "desktop") {
      tippy(el, {
        content: `<strong>${event.title}</strong><br/>${time}`,
        allowHTML: true,
        placement: "top",
        theme: "gray",
        animation: "fade",
      });
    }
  };

  const handleEventDrop = async (info: EventDropArg) => {
    const { event } = info;

    if (!event.start) {
      info.revert();
      return;
    }

    if (event.extendedProps.type === "task") {
      try {
        await handelUpdateTodo(event.extendedProps.todoID, {
          end: event.start,
        });
      } catch {
        info.revert();
      }
      return;
    }
    try {
      handelUpdateEvent({
        _id: event.id,
        title: event.title,
        start: event.start,
        end: event.end,
        allDay: event.allDay,
        isCompletedTask: event.extendedProps.isCompletedTask ?? false,
      });
    } catch {
      info.revert();
    }
  };

  const handleCalendarEventClick = (info: EventClickArg) => {
    const { event } = info;

    if (event.extendedProps.type === "task") {
      dispatch(
        openElementModal({
          type: "todo",
          mode: "editTodo",
          data: {
            selectedId: event.extendedProps.todoID,
          },
        }),
      );

      return;
    }

    handleSelectEvent(info);
  };

  return (
    <section
      className="relative w-full
    h-[calc(100dvh-76px)] max-lg:h-[calc(100dvh-136px)]
    [&_.fc-scroller]:[scrollbar-width:none]
    [&_.fc-scroller::-webkit-scrollbar]:hidden"
    >
      {showLoader ? (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="w-12 h-12 border-4 border-blue-400 border-dashed rounded-full border-t-transparent animate-spin" />
        </div>
      ) : (
        <div ref={containerRef} className="absolute inset-0 sm:px-4">
          <FullCalendar
            ref={calendarRef}
            plugins={[
              timeGridPlugin,
              dayGridPlugin,
              multiMonthPlugin,
              listPlugin,
              interactionPlugin,
            ]}
            initialView="timeGridWeek"
            firstDay={1}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right:
                "timeGridDay,timeGridWeek,dayGridMonth,listPlugin,multiMonthYear",
            }}
            views={{
              timeGridDay: {
                buttonText: "Day",
              },
              timeGridWeek: {
                buttonText: "Week",
              },
              dayGridMonth: {
                buttonText: "Month",
                dayMaxEventRows: isMobileWidth ? 6 : 3,
                fixedWeekCount: false,
              },
              listPlugin: {
                type: "listWeek",
                buttonText: "list",
              },
              multiMonthYear: {
                type: "multiMonth",
                duration: { months: 12 },
                buttonText: "Year",
                multiMonthMinWidth: 200,
              },
            }}
            dayHeaderContent={(arg) => {
              const day = arg.date.getDate();
              const month = arg.date.getMonth() + 1;

              const weekday = arg.date.toLocaleDateString("en-US", {
                weekday: "short",
              });

              return `${weekday} ${day}/${month}`;
            }}
            events={calendarItems}
            editable={true}
            selectable={true}
            select={(arg) => handleSlotAction(arg, setSlotData)}
            dateClick={(arg) => handleSlotAction(arg, setSlotData)}
            eventClick={handleCalendarEventClick}
            eventMouseEnter={handleMouseEnter}
            eventDrop={handleEventDrop}
            stickyHeaderDates="auto"
            height="100%"
            handleWindowResize={true}
            expandRows={true}
            eventClassNames="hover:opacity-80"
            datesSet={adjustCalendarLayout}
            viewDidMount={adjustCalendarLayout}
            windowResize={adjustCalendarLayout}
            businessHours={{
              daysOfWeek: [1, 2, 3, 4, 5],
              startTime: "08:00",
              endTime: "18:00",
            }}
            eventTimeFormat={{
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }}
          />
        </div>
      )}
    </section>
  );
};
