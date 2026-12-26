import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataLens — Business Intelligence",
  description: "See your business. Understand every decision.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
