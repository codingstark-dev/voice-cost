import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route(/clarity\.ms|cloudflareinsights\.com/, (route) => route.abort());
});

test("country directory exposes every supported market and useful country evidence", async ({
  page,
}) => {
  await page.goto("/countries/");
  await expect(page.locator(".market-card")).toHaveCount(29);
  await page.locator("[data-market-search]").fill("French");
  await expect(page.locator("[data-market-card]:visible")).toHaveCount(6);
  await page.locator("[data-market-search]").fill("");
  await page.locator("[data-market-region]").selectOption("Gulf");
  await expect(page.locator("[data-market-card]:visible")).toHaveCount(6);
  await expect(page.locator("[data-market-count]")).toHaveText("6 countries shown");

  await page.goto("/countries/vietnam/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Voice AI calling in Vietnam: costs and setup",
  );
  await expect(page.getByText("$1,947.00 for 10,000 outgoing minutes")).toBeVisible();
  await expect(page.getByRole("link", { name: /Compare phone line prices/ })).toHaveAttribute(
    "href",
    "/tools/sip-trunk-comparison/?country=vn&outbound=10000&inbound=0&numbers=0",
  );
  await expect(
    page.locator('a[href^="https://"]').filter({ hasText: /Authority/ }),
  ).not.toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("—");
});

test("benchmark registry filters separate measurement scopes and exports evidence", async ({
  page,
}) => {
  await page.goto("/benchmarks/");
  await expect(page.locator(".benchmark-row")).toHaveCount(10);
  await page.locator("[data-benchmark-filter]").selectOption("carrier-rtt");
  await expect(page.locator("[data-benchmark-group]:visible")).toHaveCount(1);
  await expect(page.locator("[data-benchmark-group]:visible .benchmark-row")).toHaveCount(2);
  await expect(page).toHaveURL(/scope=carrier-rtt/);

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download CSV" }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("voice-ai-latency-benchmarks.csv");
});

test("pricing watch filters the current baseline and publishes RSS", async ({ page, request }) => {
  await page.goto("/pricing/changes/");
  await page.locator("[data-pricing-filter]").selectOption("country route");
  await expect(page.locator("[data-pricing-record]:visible")).toHaveCount(29);
  await page.locator("[data-pricing-search]").fill("morocco");
  await expect(page.locator("[data-pricing-record]:visible")).toHaveCount(1);
  await expect(page.locator("[data-pricing-count]")).toHaveText("1 entry shown");

  const rss = await request.get("/pricing/changes.xml");
  expect(rss.ok()).toBe(true);
  expect(rss.headers()["content-type"]).toMatch(/(?:application\/rss\+xml|text\/xml)/);
  expect(await rss.text()).toContain("<title>Voice OSS pricing watch</title>");
});

test("Call Doctor diagnoses samples locally without putting logs in the URL", async ({ page }) => {
  await page.goto("/tools/voice-ai-call-doctor/");
  await page.getByRole("button", { name: "Sample: one-way audio" }).click();
  await expect(page.locator(".doctor-finding")).toHaveCount(1);
  await expect(page.locator(".doctor-finding")).toContainText("RTP is missing or timing out");
  expect(page.url()).toBe("http://127.0.0.1:4321/tools/voice-ai-call-doctor/");

  await page.locator("[data-doctor-file]").setInputFiles({
    name: "call.log",
    mimeType: "text/plain",
    buffer: Buffer.from("ERROR res_stasis.c: Stasis application voice-ai not registered"),
  });
  await expect(page.locator(".doctor-finding")).toContainText("Stasis application is unavailable");
  expect(page.url()).not.toContain("Stasis");
});
