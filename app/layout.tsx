import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shreyshah.dev"),
  title: {
    default: "Shrey Shah — Full Stack Developer",
    template: "%s | Shrey Shah",
  },
  description:
    "Full Stack Developer building scalable, high-performance digital experiences with modern frontend frameworks and distributed backend architectures.",
  keywords: [
    "Shrey Shah",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Shrey Shah", url: "https://shreyshah.dev" }],
  creator: "Shrey Shah",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shreyshah.dev",
    title: "Shrey Shah — Full Stack Developer",
    description:
      "Full Stack Developer building scalable, high-performance digital experiences with modern web technologies.",
    siteName: "Shrey Shah Portfolio",
    images: [
      {
        url: "/images/profile.png",
        width: 1200,
        height: 630,
        alt: "Shrey Shah — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shrey Shah — Full Stack Developer",
    description:
      "Full Stack Developer building scalable, high-performance digital experiences with modern web technologies.",
    creator: "@shreyshah_dev",
    images: ["/images/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen bg-slate-50 dark:bg-[#08090B] font-sans antialiased text-slate-900 dark:text-slate-100 selection:bg-indigo-500 selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* Subtle background grid & dot texture */}
          <div className="fixed inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-20" />
          <div className="fixed inset-0 bg-dot-pattern opacity-40 pointer-events-none -z-20" />

          {/* Sticky Navbar */}
          <Navbar />

          {/* Main App Content */}
          <div className="relative flex flex-col min-h-screen">
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
