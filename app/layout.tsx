import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RedditFree – Browse Reddit Mobile Without App Prompts",
  description: "Browser extension that bypasses Reddit's forced app downloads and improves mobile web experience."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ee1fb589-72fd-4cb7-be7a-e6f6836e8004"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
