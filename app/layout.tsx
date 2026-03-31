import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import CartDrawer from "@/components/layout/CartDrawer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import { createClient } from "@/lib/supabase/server";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Everywear Bangladesh | Luxury Fashion",
  description:
    "Discover curated luxury fashion from Everywear Bangladesh — where style meets elegance.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = createClient();
  const { data: contentData } = await supabase.from("site_content").select("key, value").eq("key", "announcement_bar").single();
  const announcementBar = contentData ? (contentData as unknown as { value: { text: string; link: string; is_active: boolean } }).value : null;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Anti-flicker script: runs before React hydration so the correct
          theme attribute is already on <html> when CSS variables are read.
          This prevents the light-flash on reload when dark mode is saved.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var theme = stored === 'dark' || stored === 'light'
                    ? stored
                    : window.matchMedia('(prefers-color-scheme: dark)').matches
                      ? 'dark'
                      : 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={cn(
          inter.variable,
          playfair.variable,
          "font-sans antialiased min-h-screen flex flex-col"
        )}
      >
        <ThemeProvider>
          {announcementBar && <AnnouncementBar {...announcementBar} />}
          <Navbar />
          <CartDrawer />
          <main className="flex-1">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
