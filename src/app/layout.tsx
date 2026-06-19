import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SimpleAuthProvider } from "@/lib/auth";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Answerspot - Sprawdź widoczność swojej firmy w AI",
  description: "Monitoruj widoczność swojej firmy w ChatGPT, Perplexity i innych AI. Dowiedz się, co poprawić, aby być widocznym dla klientów.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={inter.variable}>
      <body className="min-h-full flex flex-col bg-[#F8FAFC]">
        <SimpleAuthProvider>
          {children}
        </SimpleAuthProvider>
      </body>
    </html>
  );
}