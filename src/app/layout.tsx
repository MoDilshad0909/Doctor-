import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Schema from "@/components/Schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Best Dentist in Aliganj | Dr. Shitij Srivastava | Smiles N' Braces",
  description: "Smiles N' Braces Dental Clinic in Aliganj, Lucknow. Expert dental care by Dr. Shitij Srivastava. Specializing in braces, invisible aligners, and implants.",
  keywords: [
    "Dentist in Aliganj",
    "Best Dentist in Aliganj",
    "Orthodontist in Lucknow",
    "Braces Treatment Lucknow",
    "Dental Clinic Aliganj",
    "Dental Clinic Lucknow",
    "Invisible Aligners Lucknow",
    "Tooth Extraction Lucknow",
    "Root Canal Treatment Lucknow",
    "Dental Implant Lucknow",
    "Smile Makeover Lucknow",
    "Teeth Whitening Lucknow",
    "Kids Dentist Lucknow",
    "Emergency Dentist Lucknow",
    "Affordable Dentist",
    "Experienced Dentist",
    "Family Dentist",
    "Dental Care",
    "Dental Consultation",
    "Emergency Dental Clinic",
    "Emergency Tooth Pain",
  ],
  authors: [{ name: "Dr. Shitij Srivastava" }],
  creator: "Smiles N' Braces Dental Clinic",
  publisher: "Smiles N' Braces Dental Clinic",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://www.smilesnbraces.in", // Placeholder domain
  },
  openGraph: {
    title: "Best Dentist in Aliganj | Smiles N' Braces Dental Clinic",
    description: "Expert dental care by Dr. Shitij Srivastava in Aliganj, Lucknow. Book your consultation today.",
    url: "https://www.smilesnbraces.in",
    siteName: "Smiles N' Braces Dental Clinic",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Dentist in Aliganj | Smiles N' Braces Dental Clinic",
    description: "Expert dental care by Dr. Shitij Srivastava in Aliganj, Lucknow.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
        <Schema />
        {children}
      </body>
    </html>
  );
}
