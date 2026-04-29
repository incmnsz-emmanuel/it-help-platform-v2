import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { segoeDisplay, segoeText, segoeSmall } from "./fonts";

export const metadata: Metadata = {
  title: {
    default: "Centro de apoyo de TI",
    template: "%s · Centro de apoyo de TI",
  },
  description: "Centro de apoyo de TI",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${segoeDisplay.variable} ${segoeText.variable} ${segoeSmall.variable}`}
      style={{ height: "100%" }}
      suppressHydrationWarning
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
