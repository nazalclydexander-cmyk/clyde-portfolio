
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-code-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://clydenazal-portfolio.vercel.app";

const siteTitle =
  "Clyde Xander Nazal | Cloud & IT Professional";

const siteDescription =
  "Explore the professional portfolio of Clyde Xander Nazal, an AWS-certified IT professional specializing in cloud infrastructure, solutions architecture, technical support, and web development in the Philippines.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: siteTitle,

  description: siteDescription,

  applicationName: "Clyde Xander Nazal Portfolio",

  authors: [{ name: "Clyde Xander Nazal", url: siteUrl }],

  creator: "Clyde Xander Nazal",

  publisher: "Clyde Xander Nazal",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Clyde Xander Nazal Portfolio",
    locale: "en_PH",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#111315",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profile`,
  url: `${siteUrl}/`,
  name: siteTitle,
  description: siteDescription,

  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Clyde Xander Nazal",
    alternateName: "Clyde Nazal",
    url: `${siteUrl}/`,
    jobTitle: "Cloud and IT Professional",
    description: siteDescription,

    knowsAbout: [
      "Amazon Web Services",
      "Cloud Computing",
      "Cloud Infrastructure",
      "Solutions Architecture",
      "Linux Administration",
      "Microsoft 365",
      "Technical Support",
      "Cybersecurity",
      "Web Development",
    ],
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
        {children}
      </body>
    </html>
  );
}
