import type { Metadata } from "next";
import "./globals.css";
import MotionProvider from "@/components/Common/MotionProvider";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "First Element Builders | FIRST-EB",
  description: "First Element Builders (FIRST-EB) interactive experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
