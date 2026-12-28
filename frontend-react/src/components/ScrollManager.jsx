import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// The router changes pages without reloading, so we handle scrolling ourselves
function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null; // draws nothing
}

export default ScrollManager;