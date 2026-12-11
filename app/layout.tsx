import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abinatu Ventures | Loan management",
  description: "A clearer view of your lending portfolio, repayments, and clients."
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
