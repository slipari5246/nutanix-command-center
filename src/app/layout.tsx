import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nutanix Command Center",
  description: "Nutanix Command Center - Sales Intelligence Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
