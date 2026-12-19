import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Photokhoj - Find Your Memories",
  description: "Find your event photos easily with Photokhoj.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
