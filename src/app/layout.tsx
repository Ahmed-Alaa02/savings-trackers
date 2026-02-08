import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { GoalsProvider } from "@/context/GoalsContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Savings Goal Tracker | Track Your Financial Goals",
  description:
    "A modern savings goal tracker to help you achieve your financial dreams. Set goals, track progress, and celebrate your achievements.",
  keywords: ["savings", "goals", "finance", "tracker", "money", "budget"],
  authors: [{ name: "Savings Tracker" }],
  openGraph: {
    title: "Savings Goal Tracker",
    description: "Track your savings goals with style",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <GoalsProvider>
            <div className="gradient-bg min-h-screen">{children}</div>
          </GoalsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
