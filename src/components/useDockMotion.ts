import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const duration = 360;
type InterruptedMotion = {
  identity: string;
  hiding: boolean;
  dockProgress: number;
  dx: number;
  dy: number;
  width: number;
  height: number;
  frame: Keyframe;
  fullPath: boolean;
};

// Animate independent scale and translation so dragging can keep its own transform.
export function useDockMotion(
  visible: boolean,
  identity: string | null,
  anchor: () => HTMLElement | DOMRect | null,
  onHidden?: () => void,
  initiallyVisible = false,
) {
  const surface = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(!initiallyVisible);
  const first = useRef(true);
  const reduced = useReducedMotion();
  const interrupted = useRef<InterruptedMotion | null>(null);
  const callbacks = useRef({ anchor, onHidden });

  useLayoutEffect(() => {
    callbacks.current = { anchor, onHidden };
  });
  useLayoutEffect(() => {
    const previous = interrupted.current;
    interrupted.current = null;
    const node = surface.current;
    const initial = first.current;
    first.current = false;
    if (!node || !identity) return;
    if (visible) setHidden(false);
    const finish = () => {
      if (!visible) {
        setHidden(true);
        callbacks.current.onHidden?.();
      }
    };
    const origin = callbacks.current.anchor();
    const target = origin instanceof HTMLElement ? origin.getBoundingClientRect() : origin;
    const box = node.getBoundingClientRect();
    // Read the current preference too: it may change after the hook mounted.
    if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !target || !box.width || !box.height || (initial && initiallyVisible)) {
      finish();
      return;
    }

    const dx = target.left + target.width / 2 - box.left - box.width / 2;
    const dy = target.top + target.height / 2 - box.top - box.height / 2;
    const full = "polygon(0% 0%,100% 0%,100% 100%,0% 100%)";
    // Narrow the edge nearest the icon, including desktop icons above the window.
    const taper = (inset: number) => dy < 0
      ? `polygon(${inset}% 0%,${100 - inset}% 0%,100% 100%,0% 100%)`
      : `polygon(0% 0%,100% 0%,${100 - inset}% 100%,${inset}% 100%)`;
    const frames = [
      { translate: "0px 0px", scale: "1 1", clipPath: full, opacity: 1, offset: 0 },
      { translate: `${dx * .33}px ${dy * .32}px`, scale: ".76 .87",
        clipPath: taper(28), opacity: 1, offset: .42 },
      { translate: `${dx * .78}px ${dy * .76}px`, scale: ".26 .46",
        clipPath: taper(38), opacity: .95, offset: .76 },
      { translate: `${dx}px ${dy}px`, scale: `${target.width / box.width} ${target.height / box.height}`,
        clipPath: full, opacity: 0, offset: 1 },
    ];
    const reversing = previous?.identity === identity && previous.hiding === visible;
    const samePath = reversing && previous.fullPath && Math.abs(previous.dx - dx) < 1 &&
      Math.abs(previous.dy - dy) < 1 && previous.width === box.width && previous.height === box.height;
    const retarget = reversing && !samePath;
    const startProgress = retarget ? previous.dockProgress : visible ? 1 : 0;
    const endProgress = visible ? 0 : 1;
    const travelTime = duration * Math.abs(endProgress - startProgress);
    // If another icon takes over mid-flight, continue from the painted frame.
    // Replaying the original path against the new icon would move the window sideways.
    const animation = node.animate(retarget
      ? [previous.frame, { ...frames[visible ? 0 : frames.length - 1], offset: 1 }] : frames, {
      duration: travelTime, direction: visible && !retarget ? "reverse" : "normal",
      easing: "cubic-bezier(.4,0,.3,1)", fill: "both",
    });
    if (samePath) {
      animation.currentTime = duration * (visible ? 1 - previous.dockProgress : previous.dockProgress);
    }
    animation.onfinish = () => {
      // An exit must keep its transparent last frame until React hides or unmounts it.
      // Canceling here would briefly paint the full-size surface again.
      if (visible) animation.cancel();
      finish();
    };
    return () => {
      animation.onfinish = null;
      if (animation.playState === "running" && typeof animation.currentTime === "number") {
        const fraction = Math.min(1, animation.currentTime / Math.max(1, travelTime));
        const style = getComputedStyle(node);
        interrupted.current = {
          identity, hiding: !visible, dx, dy, width: box.width, height: box.height, fullPath: !retarget,
          dockProgress: startProgress + (endProgress - startProgress) * fraction,
          frame: { translate: style.translate, scale: style.scale, clipPath: style.clipPath, opacity: style.opacity },
        };
      }
      animation.cancel();
    };
  }, [visible, identity, reduced, initiallyVisible]);

  return { surface, hidden: !visible && hidden };
}
