"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const APP_LINK = "forge://sale";
const IOS_URL =
  "https://apps.apple.com/us/app/forge-trainer-gym-strength/id6758403402?pt=128493451&ct=christmas-sale-email&mt=8";
const ANDROID_URL =
  "https://play.google.com/store/apps/details?id=com.tendylabs.forge&utm_source=email&utm_medium=email&utm_campaign=christmas-sale-2026";

type Platform = "ios" | "android" | "desktop" | null;

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  // iPadOS reports itself as a Mac; touch support tells them apart.
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}

const appStore = (
  <a key="ios" href={IOS_URL} aria-label="Download Forge on the App Store">
    <Image src="/app-store-badge.svg" width={140} height={47} alt="Download on the App Store" />
  </a>
);
const playStore = (
  <a key="android" href={ANDROID_URL} aria-label="Get Forge on Google Play">
    <Image src="/google-play-badge.svg" width={155} height={60} alt="Get it on Google Play" />
  </a>
);

export default function SaleClient() {
  const [platform, setPlatform] = useState<Platform>(null);

  useEffect(() => {
    const p = detectPlatform();
    setPlatform(p);
    // Try to open the app straight away. Some in-app browsers block this,
    // so the button below does the same thing on tap.
    if (p !== "desktop") window.location.href = APP_LINK;
  }, []);

  const isPhone = platform === "ios" || platform === "android";
  const stores = platform === "android" ? [playStore, appStore] : [appStore, playStore];

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6 py-24">
      <div className="w-full max-w-md text-center">
        <Image
          src="/sale/trainers.webp"
          width={360}
          height={360}
          alt="The four Forge trainers"
          priority
          className="mx-auto mb-8 rounded-2xl"
        />
        <h1 className="font-barlow-condensed text-5xl font-black uppercase text-foreground mb-3">Forge is 25% off.</h1>
        <p className="text-xl text-muted-foreground mb-10">$44.99 for the year.</p>

        {isPhone && (
          <>
            <a
              href={APP_LINK}
              className="block w-full rounded-xl bg-primary py-4 text-lg font-semibold text-primary-foreground shadow-lg"
            >
              Open Forge
            </a>
            <p className="mt-8 mb-4 text-sm text-muted-foreground">Don&apos;t have Forge yet?</p>
          </>
        )}

        {platform !== null && <div className="flex flex-wrap items-center justify-center gap-4">{stores}</div>}
      </div>
    </main>
  );
}
