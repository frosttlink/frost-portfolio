import { useEffect, useRef } from "react";

export const ENABLE_CUSTOM_CURSOR = false;

const hoverSelector = "a, button, [data-cursor='hover']";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ENABLE_CUSTOM_CURSOR) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dotElement = dotRef.current;
    const ringElement = ringRef.current;
    if (!dotElement || !ringElement) return;

    const dot: HTMLDivElement = dotElement;
    const ring: HTMLDivElement = ringElement;

    document.body.classList.add("custom-cursor-active");

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let initialized = false;

    function setVisible(visible: boolean) {
      dot.dataset.visible = String(visible);
      ring.dataset.visible = String(visible);
    }

    function animate() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(animate);
    }

    function onPointerMove(event: PointerEvent) {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!initialized) {
        ringX = targetX;
        ringY = targetY;
        initialized = true;
      }

      const target = event.target;
      const hovering =
        target instanceof Element && Boolean(target.closest(hoverSelector));
      ring.dataset.hover = String(hovering);
      setVisible(true);
    }

    function onMouseOut(event: MouseEvent) {
      if (!event.relatedTarget) setVisible(false);
    }

    function onBlur() {
      setVisible(false);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("blur", onBlur);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("blur", onBlur);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!ENABLE_CUSTOM_CURSOR) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        data-hover="false"
        data-visible="false"
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        data-visible="false"
        aria-hidden="true"
      />
    </>
  );
}
