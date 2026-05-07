import type { Metadata } from "next";
import { aiSkin, brand } from "content/voice";
import { BrandImage } from "components/ui/brand-image";
import { AnnouncementBar } from "components/sections/announcement-bar";
import { SiteHeader } from "components/sections/site-header";
import { SiteFooter } from "components/sections/site-footer";
import { Eyebrow, DisplayHeading, Section } from "components/ui/section";

export const metadata: Metadata = {
  title: "The IKSIR App — Skin Tracking That Learns You",
  description:
    "Habit tracking, 7-Day Reset protocol, Sadaqah impact dashboard, and progress journal. No competitor has a companion app.",
};

const features = [
  {
    title: "Weekly skin score",
    body: "A 10-second selfie, same light, once a week. The model runs on your phone — your photos never leave the device. You get a readout of hydration, redness, evenness and fine lines.",
  },
  {
    title: "7-Day Reset protocol",
    body: "Guided daily check-ins for your first week on GlowSync™. Creatine loads over days 1–7 — the app tells you what's happening inside and what to expect.",
  },
  {
    title: "Progress journal",
    body: "Side-by-side comparisons over weeks and months. The app spots changes you'd never catch in the mirror — and tells you in plain English what's improving.",
  },
  {
    title: "Sadaqah impact dashboard",
    body: "See exactly how much your subscription has contributed to the Edhi Foundation. Track your personal total. Share your impact if you want to.",
  },
  {
    title: "Subscription management",
    body: "Pause, skip, swap or cancel from the app in two taps. Change your delivery date. Add products. No emails required.",
  },
  {
    title: "Ritual reminders",
    body: "Morning and evening nudges synced to your sachet schedule. Gentle, never nagging. Turn them off any time.",
  },
];

export default function AppPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Section className="bg-iksir-forest text-iksir-parchment" pattern>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>The {brand.name} app</Eyebrow>
            <DisplayHeading as="h1" className="mt-4 text-iksir-parchment">
              {aiSkin.headline}
            </DisplayHeading>
            <p className="mx-auto mt-6 max-w-xl text-base text-iksir-parchment/75 md:text-lg">
              {aiSkin.body}
            </p>
          </div>
        </Section>

        <Section className="bg-iksir-white">
          <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <BrandImage
                slot={8}
                src="ai-app-mockup.jpg"
                alt="IKSIR app showing weekly skin score on an iPhone"
                note="Hand holding iPhone showing the IKSIR app skin-score interface on warm travertine"
                width={1500}
                height={2000}
                className="aspect-[3/4]"
              />
            </div>
            <div className="md:col-span-7">
              <Eyebrow>No competitor has this</Eyebrow>
              <h2 className="mt-3 font-display text-3xl text-iksir-forest md:text-5xl">
                A companion app that actually does something.
              </h2>
              <p className="mt-6 max-w-xl text-base text-iksir-charcoal/80 md:text-lg">
                AG1, ARMRA, Seed, Free Soul — none of them have a companion app.
                We built one because a supplement that tracks your skin over
                time can show you what's working and adapt.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-iksir-charcoal/80">
                {aiSkin.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 rounded-full bg-iksir-gold"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section className="bg-iksir-parchment">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>What the app does</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-iksir-forest md:text-5xl">
              Six features. Zero fluff.
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-iksir-line/70 bg-iksir-white p-6 md:p-8"
                >
                  <span className="font-mono-data text-xs text-iksir-gold">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-iksir-forest">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-iksir-charcoal/80">
                    {f.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
