package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import java.util.regex.Pattern;

import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.RequestOptions;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

class RunHistoryBrowserTest extends BrowserTest {

	/** What the browser itself logs about the run that this test asks for and that is not there. */
	private static final String NOT_FOUND = "Failed to load resource: the server responded with a status of 404 ()";

	@Test
	void listsFourRunsOpensOneAndComparesTheThreeNewest() {
		page.navigate("/");
		// Different parameters, so that each run can be told from the others.
		startRun(60, 11, "1.0", "1.0");
		stopRun();
		startRun(90, 12, "2.0", "1.5");
		stopRun();
		startRun(120, 13, "3.0", "1.0");
		stopRun();
		startRun(150, 14, "4.5", "0.5");
		stopRun();

		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Runs").setExact(true)).click();

		assertThat(page.locator("app-run-list .total")).hasText("4 runs, newest first.");
		Locator rows = page.locator("app-run-list tbody tr");
		assertThat(rows.locator("th a")).hasText(new String[] { "Run 4", "Run 3", "Run 2", "Run 1" });
		Locator second = page.locator("app-run-list tbody tr[data-run='2'] td");
		assertThat(second.nth(0)).hasText(Pattern.compile("^\\d{4}-\\d\\d-\\d\\d \\d\\d:\\d\\d:\\d\\d$"));
		assertThat(second.nth(1)).hasText(Pattern.compile("^0:00:0\\d$"));
		assertThat(second.nth(2)).hasText("12");
		assertThat(second.nth(3)).hasText("2.0");
		assertThat(second.nth(4)).hasText("6");
		assertThat(page.locator("app-run-list tbody tr[data-run='3'] td").nth(4)).hasText("0");

		link("Run 2").click();

		assertThat(page).hasURL(Pattern.compile("/runs/2$"));
		assertThat(page.locator("app-run-detail h1")).hasText("Run 2");
		assertThat(page.locator("app-run-detail .length")).hasText("0 d 0 h 90 min (T = 90 min)");
		assertThat(page.locator("app-run-detail .speed")).hasText("12");
		assertThat(page.locator("app-run-detail .interval")).hasText("2.0");
		assertThat(page.locator("app-run-detail dl.parameters dd[data-machine='HighBay01']")).hasText("1.5");

		page.goBack();
		link("Compare the latest three").click();

		Locator columns = page.locator("app-run-comparison thead th");
		assertThat(columns).hasText(new String[] { "Run 4", "Run 3", "Run 2" });
		// 90 min with g = 2.0 expect 45 packages; stopped at once, only the first one exists.
		assertThat(cells("expected")).hasText(new String[] { "34", "40", "45" });
		assertThat(cells("generated")).hasText(new String[] { "1", "1", "1" });
		assertThat(cells("difference")).hasText(new String[] { "-97.06 %", "-97.50 %", "-97.78 %" });
		assertThat(cells("per-hour")).hasText(new String[] { "0.40", "0.50", "0.67" });
		assertThat(cells("energy").first()).hasText(Pattern.compile("^\\d+\\.\\d\\d$"));

		// A run started and stopped elsewhere shows up without a reload.
		startRun(60, 1, "1.0", "1.0");
		assertThat(columns).hasText(new String[] { "Run 5 active", "Run 4", "Run 3" });
		assertThat(cells("expected")).hasText(new String[] { "—", "34", "40" });
		stopRun();
		assertThat(columns).hasText(new String[] { "Run 5", "Run 4", "Run 3" });
		assertThat(cells("expected")).hasText(new String[] { "60", "34", "40" });
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);

		// On a narrow screen the table scrolls within itself; no value is broken into lines.
		page.setViewportSize(390, 800);
		assertThat(cells("started")).hasCount(3);
		double oneLine = cells("generated").first().boundingBox().height;
		for (String row : new String[] { "started", "difference" }) {
			double height = cells(row).first().boundingBox().height;
			// The label beside it may take more lines; its text must not.
			Number lines = (Number) cells(row).first().evaluate("cell => { const range = document.createRange(); "
					+ "range.selectNodeContents(cell); return new Set([...range.getClientRects()]"
					+ ".filter(r => r.width > 0).map(r => Math.round(r.top))).size; }");
			Assertions.assertEquals(1, lines.intValue(), () -> row + " takes several lines, " + height + " " + oneLine);
		}
		Assertions.assertTrue(((Number) page.evaluate("() => document.documentElement.scrollWidth")).intValue() <= 390,
				"the page itself does not scroll sideways");

		// Addresses opened directly, one of them of no run.
		page.navigate("/runs/3");
		assertThat(page.locator("app-run-detail h1")).hasText("Run 3");
		page.navigate("/runs/999");
		assertThat(page.locator("app-run-detail h1")).hasText("Run not found");
		// Once or twice: a page that has just been opened loads again when it is connected.
		pageErrors.removeIf(NOT_FOUND::equals);
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	/** AC-4 at 500 times real time, so that the run ends by itself after about 7 s. */
	@Test
	void showsTheChartsAndTheTableOfARunOnceItHasEnded() {
		startRun(60, 500, "1.5", "1.0");
		page.navigate("/runs/1");
		assertThat(page.locator("app-run-detail .pending")).containsText("Its results appear here when it ends.");
		assertThat(page.locator("app-run-detail .js-plotly-plot")).hasCount(0);
		assertThat(page.locator("app-run-detail table")).hasCount(0);
		// Survives only as long as the page is not loaded again.
		page.evaluate("() => window.sameDocument = true");

		assertThat(page.locator("app-run-detail .js-plotly-plot")).hasCount(6,
				new LocatorAssertions.HasCountOptions().setTimeout(20_000));

		Assertions.assertEquals(Boolean.TRUE, page.evaluate("() => window.sameDocument"));
		assertThat(page.locator("app-run-detail .pending")).hasCount(0);
		assertThat(page.locator("app-run-detail h1")).hasText("Run 1");
		assertThat(page.locator("app-run-detail figcaption")).hasText(new String[] {
				"Overheating events per machine", "Packages created in each simulated hour",
				"Estimated against real throughput", "Estimated against real time per package",
				"Total energy used in each simulated minute", "Energy per machine" });
		// Every chart has drawn its bars inside its own figure.
		for (int chart = 0; chart < 6; chart++) {
			assertThat(page.locator("app-run-detail figure").nth(chart).locator(".barlayer .point").first())
					.isAttached();
		}
		assertThat(result("expected")).hasText("40");
		assertThat(result("generated")).hasText("36");
		assertThat(result("completed")).hasText("33");
		assertThat(result("real-throughput")).hasText("36.00 packages/h");
		assertThat(result("real-time")).hasText("1.67 min");
		assertThat(result("total-energy")).hasText(Pattern.compile("^\\d+\\.\\d\\d Wh$"));
		double energy = Double.parseDouble(result("total-energy").innerText().replace(" Wh", ""));
		Assertions.assertEquals(293.40, energy, 293.40 * 0.05);
		assertThat(page.locator("app-run-detail [data-chart='packages-per-hour'] .barlayer")).hasText("36");
		assertThat(page.locator("app-run-detail table.machines tbody tr th")).hasText(new String[] {
				"SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01",
				"HighBay01" });
		assertThat(page.locator("app-run-detail .most-overheated"))
				.hasText("VacuumGripper01 overheated most, with 2 overheating events.");
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);

		page.navigate("/runs/999999");
		assertThat(page.locator("app-run-detail h1")).hasText("Run not found");
		assertThat(page.locator("app-run-detail .js-plotly-plot")).hasCount(0);
		pageErrors.removeIf(NOT_FOUND::equals);
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private Locator result(String key) {
		return page.locator("app-run-detail [data-result='" + key + "']");
	}

	/** Every multiplier is the same. */
	private void startRun(int minutes, int speed, String interval, String multiplier) {
		String body = """
				{"simulationDays": 0, "simulationHours": 0, "simulationMinutes": %1$d, "speedMultiplier": %2$d,
				 "packageGenerationInterval": %3$s, "machinePowerMultipliers": {"SortingLine01": %4$s,
				 "VacuumGripper02": %4$s, "ConveyorBelt01": %4$s, "VacuumGripper01": %4$s,
				 "MultiProcessing01": %4$s, "HighBay01": %4$s}}""".formatted(minutes, speed, interval, multiplier);
		APIResponse started = page.request().post("/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		Assertions.assertEquals(201, started.status(), started.text());
	}

	private void stopRun() {
		Assertions.assertEquals(200, page.request().post("/api/simulation/stop").status());
	}

	private Locator link(String name) {
		return page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName(name));
	}

	private Locator cells(String row) {
		return page.locator("app-run-comparison tr[data-row='" + row + "'] td");
	}
}
