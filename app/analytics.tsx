import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

/**
 * Free analytics for riyan.lumid.in:
 * - Vercel Web Analytics (visitors / page views)
 * - Microsoft Clarity project 101j0gmtprl (clicks, heatmaps, recordings)
 */
export default function AnalyticsScripts() {
  return (
    <>
      <Analytics />
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "101j0gmtprl");`}
      </Script>
    </>
  );
}
