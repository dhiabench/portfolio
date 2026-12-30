import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const siteUrl = "https://dhiabench.github.io/portfolio/";
const title = "Dhia Ben Cheikh | Analytics Engineer";
const description =
  "Analytics Engineer in Tunis with 5 years of experience in public data: Python and SQL pipelines, data modeling and dashboards.";
const preview = {
  url: `${siteUrl}link-preview.png`,
  width: 1200,
  height: 630,
  alt: "Dhia Ben Cheikh, Analytics Engineer",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: { title, description, url: siteUrl, type: "website", images: [preview] },
  twitter: { card: "summary_large_image", title, description, images: [preview] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={geistSans.variable}
    >
      <body>{children}</body>
    </html>
  );
}
