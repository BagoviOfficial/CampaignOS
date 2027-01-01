import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampaignOS | BAGOVI TECHNOLOGIES",
  description: "Secure campaign operations for authorised political organisations and campaign teams.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
