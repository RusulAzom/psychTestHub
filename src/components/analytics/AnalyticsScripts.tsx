"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const CONSENT_STORAGE_KEY = "psychtesthub-cookie-consent";
export const CONSENT_CHANGE_EVENT = "psychtesthub-consent-change";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || process.env.NEXT_PUBLIC_FB_PIXEL_ID;

export default function AnalyticsScripts() {
  const [consent, setConsent] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setConsent(hasAnalyticsConsent());
    const onChange = () => setConsent(hasAnalyticsConsent());
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  // Fire Meta Pixel PageView on initial load and every client-side navigation,
  // but only after consent is given and the pixel is allowed to load.
  useEffect(() => {
    if (!consent || !META_PIXEL_ID) return;
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const fire = () => {
      try {
        if (typeof window.fbq === "function") {
          window.fbq("track", "PageView");
          return;
        }
      } catch {
        // fbq not ready / blocked
      }
      if (attempts++ < 20) timer = setTimeout(fire, 150);
    };
    fire();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [consent, pathname]);

  if (!consent) return null;

  const gtmJson = JSON.stringify(GTM_ID || "");
  const gaJson = JSON.stringify(GA_ID || "");
  const metaJson = JSON.stringify(META_PIXEL_ID || "");

  return (
    <>
      {GTM_ID && (
        <>
          <Script
            id="gtm-bootstrap"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${gtmJson});`,
            }}
          />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}

      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${gaJson});`,
            }}
          />
        </>
      )}

      {META_PIXEL_ID && (
        <>
          <Script
            id="meta-pixel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${metaJson});`,
            }}
          />
          <noscript>
            <img
              alt=""
              role="presentation"
              src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
              style={{ display: "none" }}
            />
          </noscript>
        </>
      )}
    </>
  );
}