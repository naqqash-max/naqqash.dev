import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  weight: ["400"],
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naqqash Abbasi | IT Support & System Administration",
  description:
    "Portfolio of Naqqash Abbasi — IT Support, System Administration and Networking professional with knowledge of Windows Server, Active Directory, networking and IT operations.",
  authors: [{ name: "Naqqash Abbasi" }],
  keywords: [
    "Naqqash Abbasi",
    "IT Support",
    "System Administration",
    "Networking",
    "Windows Server",
    "Active Directory",
    "Group Policy",
    "CCNA",
    "IT Operations",
    "Linux Administration",
  ],
  openGraph: {
    title: "Naqqash Abbasi | IT Support & System Administration",
    description:
      "Portfolio of Naqqash Abbasi — IT Support, System Administration and Networking professional with knowledge of Windows Server, Active Directory, networking and IT operations.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${fragmentMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full bg-[#030304] text-[#F6F2FF] selection:bg-[#7C3AED]/30 selection:text-[#F6F2FF]">
        {children}
      </body>
    </html>
  );
}
