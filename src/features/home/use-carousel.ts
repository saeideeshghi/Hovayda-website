import { useCallback, useRef, useState, type TouchEvent } from "react";

const minimumSwipe = 44;

export function useCarousel(count: number) {
  const [index, select] = useState(0);
  const [touching, setTouching] = useState(false);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const move = useCallback(
    (step: number) => {
      if (count > 1) select((current) => (current + step + count) % count);
    },
    [count],
  );

  function cancel() {
    origin.current = null;
    setTouching(false);
  }

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    if (!touch || event.touches.length !== 1) return cancel();
    origin.current = { x: touch.clientX, y: touch.clientY };
    setTouching(true);
  }

  function onTouchEnd(event: TouchEvent) {
    const start = origin.current;
    const end = event.changedTouches[0];
    cancel();
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    // In RTL the next item enters from the left. Leave vertical scrolling to the browser.
    if (Math.abs(dx) >= minimumSwipe && Math.abs(dx) > Math.abs(dy) * 1.5) move(Math.sign(dx));
  }

  return {
    index,
    select,
    move,
    touching,
    gestures: { onTouchStart, onTouchEnd, onTouchCancel: cancel },
  };
}
