import localFont from "next/font/local";
import { Inter } from "next/font/google";

export const kumbhSans = localFont({
  src: "../public/fonts/Kumbh_Sans/kumbh-sans.ttf",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});