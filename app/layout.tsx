import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bui Quoc Thai | Software Engineer Portfolio",
  description:
    "Portfolio of Bui Quoc Thai, a HCMUT student focused on backend architecture, REST APIs, data systems, and full-stack engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#05070c]">{children}</body>
    </html>
  );
}
