import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";
import Providers from "./providers";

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
      <body className={cn(roboto.className)}>
        <Navbar />

        <main className="w-10/12 m-auto">
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}
