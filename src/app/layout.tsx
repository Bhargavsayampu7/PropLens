import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/context/AppContext";

export const metadata: Metadata = {
  title: "PropTech MVP | Micro-Market Investment Analyzer",
  description: "Data-driven real estate investment analysis. Make informed decisions about micro-markets based on demand, supply, affordability, and execution risk.",
  keywords: "real estate, investment, micro-market, analysis, India, property",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <main className="page-wrapper">
            {children}
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
