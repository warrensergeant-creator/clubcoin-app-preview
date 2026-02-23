import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClubCoin - App Preview",
  description: "ClubCoin iOS App Preview - Prize-linked savings meets crypto",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
