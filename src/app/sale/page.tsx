import type { Metadata } from "next";
import SaleClient from "./SaleClient";

export const metadata: Metadata = {
  title: "Forge is 25% off",
  description: "Forge is 25% off. $44.99 for the year.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://forgetrainer.ai/sale" },
};

export default function SalePage() {
  return <SaleClient />;
}
