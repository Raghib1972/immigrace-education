import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** On route change: scroll to top (unless a #hash is present) and move focus to <main> for keyboard/screen-reader users. */
const useScrollTop = () => {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    if (first.current) { first.current = false; return; }
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, hash]);
};
export default useScrollTop;
