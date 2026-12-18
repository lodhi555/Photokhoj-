
import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "PhotoKhoj | Event Photo Gallery",
  description:
    "Discover, organize and manage event photographs with PhotoKhoj.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
