export const dynamic = 'force-dynamic';
import type { Metadata } from "next";
import { Figtree, Anton } from "next/font/google";
import "./globals.css";
import UserProvider from "@/components/providers/UserProvider";
import { getCurrentUser } from "@/src/features/users/dal";
import { Toaster } from "@/components/ui/sonner"
import CookieBanner from "@/components/common/CookieBanner";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400"
});


export const metadata: Metadata = {
  metadataBase: new URL('https://www.lesfouleesavrillaises.fr'),
  title: {
    default: "Les Foulées Avrillaises - Club de course à pied à Avrillé",
    template: "%s | Les Foulées Avrillaises",
  },
  description: "Rejoignez Les Foulées Avrillaises, l'association de course à pied conviviale d'Avrillé (49). Entraînements, sorties, événements et esprit d'équipe !",
  keywords: ["course à pied", "running", "Avrillé", "49240", "association", "club d'athlétisme", "marathon", "trail", "les foulées avrillaises"],
  openGraph: {
    title: "Les Foulées Avrillaises",
    description: "Association de course à pied d'Avrillé (49).",
    url: "https://www.lesfouleesavrillaises.fr",
    siteName: "Les Foulées Avrillaises",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo/foulees-logo.png",
        width: 800,
        height: 600,
        alt: "Logo Les Foulées Avrillaises",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '8xoT_ljYKABvtk4ogIsmwVE5S0X5TeSqAaBIXBvFbcs'
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const user = await getCurrentUser();

  return (
    <html lang="fr">
      <Analytics />
      <SpeedInsights />
      <head>
        <script defer src="https://cloud.umami.is/script.js" data-website-id="11646481-f771-40fe-a7d1-74f0f84c541c"></script>
      </head>
      <body
        className={`${anton.variable} ${figtree.variable} antialiased`}
      >
        <UserProvider user={user}>
          <Toaster />
          <CookieBanner />
          {children}
        </UserProvider>
      </body>
    </html>
  );
}
