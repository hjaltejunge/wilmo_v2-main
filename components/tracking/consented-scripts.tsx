"use client";

import Script from "next/script";
import { useConsent } from "@/lib/consent";

const isTrackingEnabled = () => {
  // Allow tracking in production OR when explicitly enabled via env var
  return process.env.NODE_ENV === "production" || 
         process.env.NEXT_PUBLIC_ENABLE_TRACKING === "true";
};

export const ConsentedScripts = () => {
  const { hasAnalytics, hasMarketing } = useConsent();

  const trackingEnabled = isTrackingEnabled();
  const enableAnalytics = hasAnalytics && trackingEnabled;
  const enableMarketing = hasMarketing && trackingEnabled;

  return (
    <>
      {/* Google Analytics (analytics category) */}
      {enableAnalytics && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? (
        <>
          <Script
            id="ga4-loader"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
          />
          <Script
            id="ga4-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
              `,
            }}
          />
        </>
      ) : null}

      {/* HubSpot (marketing category) */}
      {enableMarketing && process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID ? (
        <Script
          id="hs-script-loader"
          strategy="afterInteractive"
          src={`https://js.hs-scripts.com/${process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID}.js`}
        />
      ) : null}

      {/* LinkedIn Insight (marketing) */}
      {enableMarketing && process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ? (
        <>
          <Script
            id="linkedin-insight-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                _linkedin_partner_id = "${process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID}";
                window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
                window._linkedin_data_partner_ids.push(_linkedin_partner_id);
              `,
            }}
          />
          <Script
            id="linkedin-insight-loader"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(l){
                  if (!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}
                  var s=document.getElementsByTagName("script")[0];
                  var b=document.createElement("script");
                  b.type="text/javascript";b.async=true;
                  b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";
                  s.parentNode.insertBefore(b,s);
                })(window.lintrk);
              `,
            }}
          />
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              alt=""
              src={`https://px.ads.linkedin.com/collect/?pid=${process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID}&fmt=gif`}
            />
          </noscript>
        </>
      ) : null}

      {/* Facebook Pixel (marketing) */}
      {enableMarketing && process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID ? (
        <>
          <Script
            id="facebook-pixel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
            }}
          />
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      ) : null}
    </>
  );
};
