import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zero-Trust Security Platform — Command Centre",
  description: "Zero-trust network architecture with OPA/Rego policy engine, mTLS, MITRE ATT&CK mapping, and real-time threat detection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased scanlines">{children}</body>
    </html>
  );
}
