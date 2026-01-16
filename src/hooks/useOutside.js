// ========= hooks/useOutside.js =========
import { useEffect } from "react";
export function useOutside(active, ref, cb) {
  useEffect(() => {
    if (!active) return;
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) cb();
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [active, ref, cb]);
}