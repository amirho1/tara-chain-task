"use client";

function onWindowResize(callback: (width: number, height: number) => void, delay = 200) {
  let timeout: undefined | NodeJS.Timeout;

  window.addEventListener("resize", () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      callback(window.innerWidth, window.innerHeight);
    }, delay);
  });
}

// Example usage:

import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function BackgroundIMG() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    setSize({ width, height });

    onWindowResize((width, height) => {
      setSize({ width, height });
    });
  }, []);

  return (
    <div className="absolute right-0 left-0 z-[-1] xl:top-28  md:top-10/12 sm:top-10/12 xs:top-10/12">
      <Image src="/homeBackground.webp" alt="back ground image" width={size.width} height={1508} />
    </div>
  );
}
