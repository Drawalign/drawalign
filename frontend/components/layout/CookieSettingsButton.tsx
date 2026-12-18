"use client";

import { useTranslations } from "next-intl";
import { openConsentSettings } from "@/lib/consent";

export function CookieSettingsButton({ className }: { className?: string }) {
	const t = useTranslations("cookies");
	if (!process.env.NEXT_PUBLIC_GTM_ID) return null;

	return (
		<button type="button" onClick={openConsentSettings} className={className}>
			{t("settings")}
		</button>
	);
}
