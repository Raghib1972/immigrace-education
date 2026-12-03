import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** On route change: scroll to top, or to the #hash section if present (pages load lazily, so retry briefly). Then move focus to <main>. */
const useScrollTop = () => {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    let timer;
    if (!hash) window.scrollTo(0, 0);
    else {
      let tries = 0;
      const seek = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) el.scrollIntoView({ block: "start" });
        else if (tries++ < 15) timer = setTimeout(seek, 100);
      };
      seek();
    }
    if (first.current) { first.current = false; return () => clearTimeout(timer); }
    document.getElementById("main")?.focus({ preventScroll: true });
    return () => clearTimeout(timer);
  }, [pathname, hash]);
};
export default useScrollTop;
