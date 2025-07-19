import type { Metadata } from "next";
import './fontawesome';
import '@splidejs/splide/dist/css/splide.min.css';
import localFont from "next/font/local";
import "./globals.css";
import TopNav from "./components/top-nav/page";
import Footer from "./components/footer/page";


const gotham = localFont({
  src: [
    {
      path: "../../public/fonts/gotham-book.otf",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-gotham",
});

const garet = localFont({
  src: [
    {
      path: "../../public/fonts/garet-book.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-garet",
});

const garetBold = localFont({
  src: [
    {
      path: "../../public/fonts/garet-bold.otf",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-garet-bold",
});

export const metadata: Metadata = {
  title: "Will Enterprise",
  description:
    "Welcome to Will Enterprise, where we lead the way in sustainable and innovative manufacturing solutions specializing in the construction, industrial, and agriculture sectors. We empower our clients to establish efficient supply chains, ensuring seamless production processes from initial engineering and product development to mass production and global logistics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${garet.variable} ${garetBold.variable} ${gotham.variable}`}>
      <body>
        <TopNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
