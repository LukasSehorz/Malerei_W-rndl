/**
 * Google Tag Manager + Google Consent Mode v2.
 *
 * Die beiden Skripte werden als Inline-Skripte ganz oben im <head> ausgeliefert
 * (siehe `src/routes/__root.tsx`). Reihenfolge ist zwingend:
 *   1. Consent-Default („denied") + gespeicherte Nutzerentscheidung
 *   2. GTM-Loader
 * Nur so laufen Google-Dienste erst nach einer Einwilligung an.
 */

export const GTM_CONTAINER_ID = "GTM-KNL7GCSD";

/**
 * Setzt alle einwilligungspflichtigen Kategorien auf „denied" und spielt
 * anschliessend – falls vorhanden – die gespeicherte Entscheidung ein.
 * `wait_for_update` gibt dem Update 500 ms Zeit, bevor Tags ausloesen.
 */
export const consentBootstrapScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});
(function(){
  try {
    var c = JSON.parse(localStorage.getItem('cookie_consent_v1') || 'null');
    if (c) {
      gtag('consent', 'update', {
        ad_storage: c.marketing ? 'granted' : 'denied',
        ad_user_data: c.marketing ? 'granted' : 'denied',
        ad_personalization: c.marketing ? 'granted' : 'denied',
        analytics_storage: c.analytics ? 'granted' : 'denied'
      });
    }
  } catch (e) {}
})();
`.trim();

/** Standard-Snippet des Google Tag Managers. */
export const gtmLoaderScript = `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');
`.trim();

/** noscript-Fallback – gehoert direkt hinter das oeffnende <body>-Tag. */
export const gtmNoscriptHtml = `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
