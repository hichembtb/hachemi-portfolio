import { Archivo, Bricolage_Grotesque, DM_Sans } from "next/font/google";

/** Editorial typeface for the homepage, navigation and footer. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

/** Playful theme. Not preloaded, so other themes never download them. */
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  preload: false,
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  preload: false,
});
