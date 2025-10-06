import Hero from "@/components/Hero";
import BackgroundIMG from "@/components/home/BackgroundIMG";
import Image from "next/image";

export default function Home() {
  return (
    <div className="[&>*]:mt-[60px]">
      <Hero />
      <BackgroundIMG />
    </div>
  );
}
