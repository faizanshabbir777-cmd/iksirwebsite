import Link from "next/link";
import { brand, navigation } from "content/voice";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-iksir-line/60 bg-iksir-parchment/90 backdrop-blur">
      <div className="iksir-container flex h-18 items-center justify-between gap-6 py-4">
        <Link
          href="/"
          aria-label={`${brand.name} home`}
          className="font-display text-2xl tracking-[0.22em] text-iksir-forest md:text-[26px]"
        >
          {brand.wordmark}
        </Link>
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm text-iksir-forest/85">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition hover:text-iksir-forest"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4 text-sm text-iksir-forest/85">
          <Link href="/account" className="hidden md:inline-flex">
            Account
          </Link>
          <Link
            href="/cart"
            aria-label="Bag"
            className="inline-flex items-center rounded-full border border-iksir-forest/15 px-4 py-1.5 text-iksir-forest"
          >
            Bag <span className="ml-1 text-iksir-forest/55">(0)</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
