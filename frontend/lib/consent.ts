// Single source of truth for the cookie-consent choice, shared by the inline init script
// (GoogleTag), the banner and the footer "manage cookies" button.

export const CONSENT_STORAGE_KEY = "cookie-consent";
export const CONSENT_OPEN_EVENT = "cookie-consent:open";
export const CONSENT_CHANGE_EVENT = "cookie-consent:change";
// Consent expires after 6 months, then the banner is shown again.
export const CONSENT_MAX_AGE_MS = 6 * 30 * 24 * 60 * 60 * 1000;

export const CONSENT_SIGNALS = [
	"ad_storage",
	"ad_user_data",
	"ad_personalization",
	"analytics_storage",
] as const;

type ConsentState = "granted" | "denied";

export function consentSignals(state: ConsentState) {
	return Object.fromEntries(CONSENT_SIGNALS.map((signal) => [signal, state]));
}

type StoredConsent = { granted: boolean; ts: number };

export function readConsent(): boolean | null {
	try {
		const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
		if (!raw) return null;
		const { granted, ts } = JSON.parse(raw) as StoredConsent;
		if (typeof granted !== "boolean" || Date.now() - ts > CONSENT_MAX_AGE_MS) return null;
		return granted;
	} catch {
		return null;
	}
}

export function saveConsent(granted: boolean) {
	try {
		const value: StoredConsent = { granted, ts: Date.now() };
		window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
	} catch {
		// Storage unavailable (private mode): the choice only lasts for this page view.
	}
	window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

export function openConsentSettings() {
	window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
