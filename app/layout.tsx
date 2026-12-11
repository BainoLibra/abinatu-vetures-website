import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abinatu Ventures | Fair Solutions. Lasting Results.",
  description: "Abinatu Ventures offers flexible loans, personal debt and rent arrears recovery, and financial consulting."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
