import type { Metadata } from "next";
import { Luckiest_Guy, Lilita_One, Alfa_Slab_One, Pixelify_Sans } from "next/font/google";
import "./globals.css";

// Fonts matched from the BTLG logo
const luckiestGuy = Luckiest_Guy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-luckiest-guy",
}); // B & L — chunky cartoon letters
const lilitaOne = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita-one",
}); // T — heavy rounded sans
const alfaSlabOne = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alfa-slab-one",
}); // G — heavy slab serif
const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixelify-sans",
}); // e — chunky pixel font (variable weight)

export const metadata: Metadata = {
  title: "Bootleg",
  description: "Geometry dash content group",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${luckiestGuy.variable} ${lilitaOne.variable} ${alfaSlabOne.variable} ${pixelifySans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-linear-to-br from-blue-300 to-white">
        {children}
      </body>
    </html>
  );
}
