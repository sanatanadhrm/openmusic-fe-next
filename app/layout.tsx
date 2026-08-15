// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/providers/query-providers";
import ReduxProvider from "@/providers/redux-providers";

export const metadata: Metadata = {
  title: "OpenMusic - Katalog Album & Lagu Populer",
  description: "Jelajahi koleksi album eksklusif dan deretan lagu populer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="h-full bg-black text-zinc-100 antialiased">
      <body className="min-h-full flex flex-col">
        <ReduxProvider>
          <QueryProvider>
            {children}
          </QueryProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}