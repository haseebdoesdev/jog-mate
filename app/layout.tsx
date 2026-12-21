import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const body = Barlow({ variable: "--font-body", subsets: ["latin"], weight: ["400", "600"] });
const display = Barlow_Condensed({ variable: "--font-display", subsets: ["latin"], weight: "700" });

export const metadata: Metadata = {
  title: "JogMate: find a jogging partner",
  description: "Find a jogging partner who shares your area, pace and time of day.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="brand">
              JogMate
            </Link>
            <nav aria-label="Main">
              <Link href="/">Home</Link>
              <Link href="/joggers">Joggers</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">Abdul Haseeb, FA23-BCS-120</div>
        </footer>
      </body>
    </html>
  );
}
