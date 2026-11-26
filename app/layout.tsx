import "./globals.css";
import type { Metadata } from "next";
import { Sidebar } from "@/components/sidebar";
export const metadata: Metadata = { title: "LIE — Lead Intelligence", description: "Lead intelligence and enrichment workspace" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div className="min-h-screen md:flex"><Sidebar/><main className="min-w-0 flex-1 p-5 md:p-8">{children}</main></div></body></html>;
}
