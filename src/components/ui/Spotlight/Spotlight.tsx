import { useEffect, useState, type CSSProperties } from "react";
import styles from "./Spotlight.module.css";

const Spotlight = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const isDesktop = window.innerWidth >= 1024;
      setPosition({
        x: isDesktop ? e.pageX : e.clientX,
        y: isDesktop ? e.pageY : e.clientY,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const spotlightStyle = {
    "--x": `${position.x}px`,
    "--y": `${position.y}px`,
  } as CSSProperties;

  return (
    <div
      className={styles.spotlight}
      style={spotlightStyle}
      aria-hidden="true"
    />
  );
};

export default Spotlight;
