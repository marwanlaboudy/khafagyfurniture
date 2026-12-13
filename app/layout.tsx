import type { Metadata } from "next";
import "./globals.css";
import MotionProvider from "@/components/Common/MotionProvider";

export const metadata: Metadata = {
  title: "KTC",
  description: "KTC interactive experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
