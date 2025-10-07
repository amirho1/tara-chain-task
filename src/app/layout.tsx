import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";
import Providers from "../providers/providers";
import { WagmiProviders } from "@/providers/wagmiProvider";

const roboto = Roboto({
  subsets: ["latin"], // Specify the character subsets you need
  display: "swap", // Controls how the font is displayed
});

export const metadata: Metadata = {
  title: "Tara Chain",
  description: "Tara chain task",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <WagmiProviders>
        <body
          className={cn(
            roboto.className,
            "bg-no-repeat bg-top bg-cover bg-[url(/homeBackground.webp)]"
          )}
          style={{
            backgroundSize: "100% 1200px",
            height: "100%",
          }}
        >
          <Navbar />

          <main className="w-10/12 m-auto relative min-h-screen pb-30">
            <Providers>{children}</Providers>
          </main>
        </body>
      </WagmiProviders>
    </html>
  );
}
