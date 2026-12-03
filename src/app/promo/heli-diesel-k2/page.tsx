import type { Metadata } from "next";
import PromoLanding from "./PromoLanding";

export const metadata: Metadata = {
  title:
    "Grúa Horquilla HELI Diesel K2 CPCD25-Q13K2 — 2,5 toneladas (2.500 kg) · $11.490.000 + IVA",
  description:
    "Grúa horquilla HELI Serie K2 CPCD25-Q13K2 de 2,5 toneladas (2.500 kg). Motor Quanchai con transmisión powershift, altura 4.700 mm y bajo consumo de combustible. $11.490.000 + IVA. Alianza con Progreso: tasa especial y primera cuota en 2027. Según stock disponible.",
  alternates: { canonical: "/promo/heli-diesel-k2" },
  robots: { index: false, follow: true },
  openGraph: {
    title:
      "HELI Diesel K2 CPCD25-Q13K2 · 2,5 toneladas (2.500 kg) — $11.490.000 + IVA",
    description:
      "Capacidad 2,5 toneladas (2.500 kg). Motor Quanchai con transmisión powershift, altura 4.700 mm y bajo consumo. Alianza con Progreso: tasa especial y primera cuota en 2027.",
    type: "website",
    url: "https://heliforklift.cl/promo/heli-diesel-k2",
    images: [
      {
        url: "/assets/promo/heli-diesel-k2-cpcd25-3-dic26d.webp",
        width: 1080,
        height: 1080,
        alt: "Grúa Horquilla HELI Diesel K2 CPCD25-Q13K2 — 2,5 toneladas (2.500 kg)",
      },
    ],
  },
};

export default function PromoHeliDieselK2Page() {
  return <PromoLanding />;
}
