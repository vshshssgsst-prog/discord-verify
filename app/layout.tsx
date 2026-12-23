import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bot Control Center",
  description: "Real-time Discord security and server management dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#09090b] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
