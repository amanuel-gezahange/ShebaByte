import { Noto_Sans_Ethiopic } from "next/font/google";

/** The site fonts have no Ethiopic letters, so Amharic pages and guides load this one. */
export const ethiopic = Noto_Sans_Ethiopic({ subsets: ["ethiopic", "latin"], display: "swap" });
