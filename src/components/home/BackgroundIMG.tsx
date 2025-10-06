"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function BackgroundIMG() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const width = window.document.documentElement.clientWidth;
    const height = window.document.documentElement.clientHeight;
    setSize({ width, height });
  }, []);

  return (
    <div className="absolute -left-5 z-[-1] top-1">
      <Image src="/homeBackground.webp" alt="back ground image" width={size.width} height={1508} />
    </div>
  );
}
