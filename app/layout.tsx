import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "ShopVerse – Quality Products Online", template: "%s | ShopVerse" },
  description: "Discover thousands of products across electronics, clothing, jewelry and more. Best prices, fast delivery.",
  keywords: ["online store", "shopping", "electronics", "clothing", "deals"],
  openGraph: {
    type: "website",
    siteName: "ShopVerse",
    title: "ShopVerse – Quality Products Online",
    description: "Discover thousands of products at the best prices."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-body bg-gray-50 min-h-screen flex flex-col">
        <AppProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
