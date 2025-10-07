import React from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import translate from "@/lib/translate";
import { WalletConnect } from "./WalletConnect";

export default function Navbar() {
  return (
    <nav className="py-8 border-b border-white/50 ">
      <div className="m-auto w-10/12 flex justify-between items-center">
        <Logo />
        <WalletConnect />
      </div>
    </nav>
  );
}
