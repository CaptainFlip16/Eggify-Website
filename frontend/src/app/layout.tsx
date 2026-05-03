import type { Metadata } from "next";
import { Epilogue, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const epilogue = Epilogue({
  variable: "--font-heading",
  subsets: ["latin"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Egg Timer Pro | Perfect Eggs. Every Time.",
  description: "Achieve perfect egg consistency with our smart timer and AI kitchen assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${epilogue.variable} ${beVietnamPro.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
