import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Support Response Time Optimizer",
  description: "Optimize support ticket routing for faster response times"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e5134913-76e6-4506-8bfa-0b9bdbcbdbff"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
