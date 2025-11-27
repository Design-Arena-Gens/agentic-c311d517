export const metadata = {
  title: {
    default: "AquaFlow Pro ? Industrial Water Pump",
    template: "%s | AquaFlow Pro"
  },
  description: "High-efficiency, corrosion-resistant industrial water pump with smart monitoring.",
  openGraph: {
    title: "AquaFlow Pro ? Industrial Water Pump",
    description: "High-efficiency, corrosion-resistant industrial water pump with smart monitoring.",
    url: "https://agentic-c311d517.vercel.app",
    siteName: "AquaFlow Pro",
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "AquaFlow Pro" }
    ],
    locale: "en_US",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
