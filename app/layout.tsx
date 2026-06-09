import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import Shell from "@/components/layout/Shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hometown.cool"),
  title: {
    default: "Home Town Heating & Cooling | Heat Pump | Mass Save | Oil Burner | Plymouth",
    template: "%s | Home Town Heating & Cooling",
  },
  description: "Reliable HVAC services for Plymouth, MA and surrounding areas. Heating, cooling, heat pumps, maintenance, and Mass Save energy efficiency programs.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Home Town Heating & Cooling | Plymouth MA HVAC",
    description: "Expert heating, cooling, and energy-efficient HVAC solutions in Plymouth and the South Shore. Free estimates and inspections available.",
    images: [{ url: "/images/interior-of-living-room-with-yellow-couch-and-air-2023-11-27-05-02-24-utc-scaled.jpg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="hometown-theme"
          disableTransitionOnChange
        >
          <Shell>{children}</Shell>
          <Toaster position="top-center" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
