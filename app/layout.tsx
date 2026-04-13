import { CartProvider } from "components/cart/cart-context";
import { GeistSans } from "geist/font/sans";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import type { Cart } from "lib/shopify/types";
import { ReactNode } from "react";
import { Toaster } from "sonner";
import "./globals.css";
import { baseUrl } from "lib/utils";
import { brand } from "content/voice";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

const { SITE_NAME } = process.env;

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: SITE_NAME ?? `${brand.name} ${brand.product}`,
    template: `%s | ${SITE_NAME ?? brand.name}`,
  },
  robots: {
    follow: true,
    index: true,
  },
};

/**
 * Resolve the cart promise without requiring Shopify env vars during local
 * development of the brand surface. If the Shopify integration isn't wired up
 * yet, hand back a resolved-undefined promise so the CartProvider still mounts
 * and downstream consumers don't crash.
 */
async function resolveCart(): Promise<Cart | undefined> {
  if (!process.env.SHOPIFY_STORE_DOMAIN) return undefined;
  try {
    const { getCart } = await import("lib/shopify");
    return await getCart();
  } catch {
    return undefined;
  }
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Don't await — pass the Promise straight to the context provider.
  const cart = resolveCart();

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${inter.variable} ${cormorant.variable} ${jetbrains.variable}`}
    >
      <body className="bg-iksir-parchment text-iksir-charcoal antialiased">
        <CartProvider cartPromise={cart}>
          {children}
          <Toaster closeButton />
        </CartProvider>
      </body>
    </html>
  );
}
