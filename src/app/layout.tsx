import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClubCoin — iOS App Preview",
  description: "Interactive preview of the ClubCoin iOS app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
