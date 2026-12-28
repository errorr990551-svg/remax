import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const last = useRef(pathname);

  useEffect(() => {
    // Only on a move to another page: on the first load the browser has placed the page already, maybe on the
    // form (#rfq link tapped before the script had loaded) or where a reload left it
    if (last.current === pathname) return;
    last.current = pathname;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
