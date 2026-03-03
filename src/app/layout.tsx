import type { Metadata } from "next";
import { Cairo, El_Messiri } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

const elMessiri = El_Messiri({
  variable: "--font-display",
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "رؤية | جمعية المكفوفين الأهلية بالمدينة المنورة",
  description: "الموقع الرسمي لجمعية المكفوفين الأهلية (رؤية) بالمدينة المنورة لتقديم خدمات دعم وتأهيل المكفوفين والمكفوفات.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${elMessiri.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
