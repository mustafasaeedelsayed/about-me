import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";

const title = "Mustafa Saeed — UI/UX designer";
const description =
  "Mustafa Saeed is a UI/UX designer in Awsim, Giza, Egypt. He designs interfaces in Figma and ships them as working sites and apps. Open to remote.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en",
    images: [{ url: "/shots/movewell.webp", width: 1200, height: 750 }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
