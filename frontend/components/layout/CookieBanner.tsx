"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { CONSENT_OPEN_EVENT, readConsent, saveConsent } from "@/lib/consent";

export function CookieBanner() {
	const t = useTranslations("cookies");
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		if (!process.env.NEXT_PUBLIC_GTM_ID) return;
		if (readConsent() === null) setVisible(true);
		const open = () => setVisible(true);
		window.addEventListener(CONSENT_OPEN_EVENT, open);
		return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
	}, []);

	if (!visible) return null;

	const choose = (granted: boolean) => {
		const wasGranted = readConsent() === true;
		saveConsent(granted);
		setVisible(false);
		// Google's script, once loaded, cannot be removed from the page: reload so it is gone.
		if (wasGranted && !granted) window.location.reload();
	};

	return (
		<section
			aria-label={t("title")}
			className="fixed inset-x-0 bottom-0 z-50 border-t bg-white p-5 shadow-lg md:inset-x-auto md:right-5 md:bottom-5 md:max-w-md md:rounded-2xl md:border"
		>
			<h2 className="mb-2 font-medium text-base">{t("title")}</h2>
			<p className="mb-4 text-sm leading-normal md:text-sm">
				{t("text")}{" "}
				<Link href="/politique-de-confidentialite" className="underline">
					{t("privacy")}
				</Link>
			</p>
			<div className="flex gap-3">
				<Button size="sm" variant="foreground" onClick={() => choose(false)}>
					{t("refuse")}
				</Button>
				<Button size="sm" variant="foreground" onClick={() => choose(true)}>
					{t("accept")}
				</Button>
			</div>
		</section>
	);
}
