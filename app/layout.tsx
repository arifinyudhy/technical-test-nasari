import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PT XYZ - Inventory Management",
  description: "Sistem manajemen inventori kendaraan bekas PT XYZ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
