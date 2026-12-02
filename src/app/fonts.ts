import { Archivo } from "next/font/google";

/** Editorial typeface for the homepage, navigation and footer. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
