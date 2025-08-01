import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from 'react';
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Todo App",
  description: "A simple and elegant todo application",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
      <html lang="en">
        <body className={`${inter.className} bg-[#0D0D0D] text-white flex flex-col`}>
          {/* Header */}
          <header className="bg-black h-40 flex-shrink-0 flex items-center justify-center pt-8">
            <div className="max-w-[736px] mx-auto flex items-center justify-center">
              <h1 
                className="font-black leading-none tracking-normal flex items-center gap-3"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 900,
                  fontSize: '40px',
                  lineHeight: '100%',
                  letterSpacing: '0%'
                }}
              >
                <span className="text-[#4EA8DE]">🚀</span>
                <span className="text-[#4EA8DE]">Todo</span>{' '}
                <span className="text-[#5E60CE]">App</span>
              </h1>
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1">{children}</main>
        </body>
      </html>
    )
}