import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productos",
  description: "Explorador de productos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}