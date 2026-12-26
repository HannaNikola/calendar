import { useState, useCallback, useEffect } from "react";
import { useScreenType } from "./useScreenType";

type FullCalendarApiRef = React.RefObject<{ getApi: () => any } | null>;
type DivRef = React.RefObject<HTMLDivElement | null>;

export const useCalendarLayout = (
  calendarRef: FullCalendarApiRef,
  containerRef: DivRef,
  screenType: ReturnType<typeof useScreenType>,
) => {
  const MOBILE_BREAKPOINT = 672;
  const TABLET_BREAKPOINT = 1024;
  const [isMobileWidth, setIsMobileWidth] = useState(false);
  const [isTabletWidth, setIsTabletWidth] = useState(false);

  const checkViewport = useCallback(() => {
    const width = window.innerWidth;
    setIsMobileWidth(width <= MOBILE_BREAKPOINT);
    setIsTabletWidth(width > MOBILE_BREAKPOINT && width <= TABLET_BREAKPOINT);
  }, []);

  // только пересчёт размера, без записи стилей
  const adjustCalendarLayout = useCallback(() => {
    calendarRef.current?.getApi?.()?.updateSize();
  }, [calendarRef]);

  useEffect(() => {
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, [checkViewport]);

  // следим за самим контейнером, а не за окном
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => adjustCalendarLayout());
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef, adjustCalendarLayout]);

  return { adjustCalendarLayout, isMobileWidth, isTabletWidth, calendarClasses: "" };
};