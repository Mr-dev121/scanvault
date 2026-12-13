import { useEffect, useState } from "react";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 600); // brief brand flash, then lift
    const removeTimer = setTimeout(() => setRemoved(true), 1300); // after fade-out
    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div className={`preloader ${hidden ? "preloader--hidden" : ""}`}>
      <div className="preloader__inner">
        <div className="preloader__logo">
          <i className="bi bi-archive" aria-hidden="true" />
        </div>
        <span className="brand__name">ScanVault</span>
        <div className="preloader__bar">
          <span />
        </div>
      </div>
    </div>
  );
}
