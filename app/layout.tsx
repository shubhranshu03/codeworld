import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  variable: "--font-minecraft",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeWorld – Learn Coding Through Practice & Real Projects",
  description: "CodeWorld is a gamified coding learning platform where you practice with real challenges, build projects, compete in monthly contests, and grow with a developer community. Start your coding journey today.",
  keywords: ["learn coding", "coding challenges", "programming practice", "web development", "javascript learning", "coding platform", "CodeWorld"],
  authors: [{ name: "CodeWorld" }],
  openGraph: {
    images: ["/Home/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Home/og.png"],
  },
  icons: {
    icon: "/Home/fav.png",
    apple: "/Home/fav.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.cdnfonts.com/css/minecraftia"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem("codeworld-theme");document.documentElement.setAttribute("data-theme",t==="dark"||t==="light"?t:"light");})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pressStart2P.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
