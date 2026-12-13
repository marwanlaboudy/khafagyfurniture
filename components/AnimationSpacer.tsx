"use client";

import { useEffect, useState } from "react";

type Props = {
  frames?: number;
  pxPerFrame?: number;
};

export default function AnimationSpacer({ frames = 146, pxPerFrame = 20 }: Props) {
  const [height, setHeight] = useState(frames * pxPerFrame);

  useEffect(() => {
    const compute = () => {
      setHeight(frames * pxPerFrame);
    };

    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [frames, pxPerFrame]);

  return (
    <div
      data-animation-spacer
      style={{ height: `${height}px`, width: "100%" }}
      aria-hidden="true"
    />
  );
}
