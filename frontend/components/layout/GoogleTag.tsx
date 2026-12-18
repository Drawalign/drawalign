"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_CHANGE_EVENT, consentSignals, readConsent } from "@/lib/consent";

export function GoogleTag() {
	const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
	const [granted, setGranted] = useState(false);

	useEffect(() => {
		const sync = () => setGranted(readConsent() === true);
		sync();
		window.addEventListener(CONSENT_CHANGE_EVENT, sync);
		return () => window.removeEventListener(CONSENT_CHANGE_EVENT, sync);
	}, []);

	if (!gtmId || !granted) return null;

	return (
		<Script id="gtm" strategy="afterInteractive">
			{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', ${JSON.stringify(consentSignals("denied"))});
gtag('consent', 'update', ${JSON.stringify(consentSignals("granted"))});
gtag('js', new Date());
var s = document.createElement('script');
s.async = true;
s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ${JSON.stringify(gtmId)};
document.head.appendChild(s);`}
		</Script>
	);
}
