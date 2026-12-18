import { expect, test } from "@playwright/test";

const GOOGLE = "**/www.googletagmanager.com/**";

test.describe("consentement cookies", () => {
	let googleRequests: string[];

	test.beforeEach(async ({ page }) => {
		googleRequests = [];
		// Aucun vrai trafic vers Google pendant les tests : on enregistre ce que la page demande.
		await page.route(GOOGLE, (route) => {
			googleRequests.push(route.request().url());
			return route.fulfill({ status: 200, contentType: "application/javascript", body: "" });
		});
	});

	test("n'envoie rien à Google avant le choix", async ({ page }) => {
		await page.goto("/");
		await expect(page.getByRole("button", { name: "Accepter" })).toBeVisible();
		expect(googleRequests).toHaveLength(0);
	});

	test("n'envoie rien à Google après un refus, et mémorise le choix", async ({ page }) => {
		await page.goto("/");
		await page.getByRole("button", { name: "Refuser" }).click();
		await expect(page.getByRole("button", { name: "Refuser" })).toBeHidden();
		await page.reload();
		await expect(page.getByRole("button", { name: "Accepter" })).toBeHidden();
		expect(googleRequests).toHaveLength(0);
	});

	test("charge Google après acceptation", async ({ page }) => {
		await page.goto("/");
		await page.getByRole("button", { name: "Accepter" }).click();
		await expect.poll(() => googleRequests.some((url) => url.includes("gtm.js"))).toBe(true);
	});

	test("recharge Google au chargement suivant si le choix est « accepté »", async ({ page }) => {
		await page.goto("/");
		await page.getByRole("button", { name: "Accepter" }).click();
		await expect.poll(() => googleRequests.length).toBeGreaterThan(0);
		const requestAfterReload = page.waitForRequest(/gtm\.js\?id=/);
		await page.reload();
		await requestAfterReload;
		await expect(page.getByRole("button", { name: "Accepter" })).toBeHidden();
	});
});
