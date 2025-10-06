import Image from "next/image";
import React from "react";

function Text() {
  return (
    <div className="max-w-[660px] flex flex-col gap-2.5">
      <h3 className="text-primary text-2xl">LOREM EPSUM</h3>

      <h1 className="text-6xl">
        <span className="text-primary">Lorem ipsum dolor</span> sit amet, consectetur
      </h1>

      <p className="text-sm">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Eget velit aliquet sagittis id consectetur purus ut faucibus
        pulvinar. Sit amet commodo nulla facilisi nullam vehicula. Arcu risus quis varius quam
        quisque id diam.
      </p>
    </div>
  );
}

function RightImage() {
  return (
    <div className="relative min-h-[400px] w-[422px] ">
      <Image
        src="/heroImage.svg"
        alt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt"
        width={422}
        height={528}
        className="absolute left-0 -top-[140px]"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <header className="text-white mt-16 flex items-center justify-between flex-wrap gap-20">
      <Text />
      <RightImage />
    </header>
  );
}
