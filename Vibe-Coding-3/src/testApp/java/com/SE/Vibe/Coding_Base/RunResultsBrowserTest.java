package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.assertions.LocatorAssertions;
import com.microsoft.playwright.options.RequestOptions;

import org.junit.jupiter.api.Test;
import org.springframework.test.annotation.DirtiesContext;

/** ANA-3, ANA-4 and ANA-5 in a real browser, with real charts. */
// The test stores runs.
@DirtiesContext
class RunResultsBrowserTest extends BrowserTest {

	@Test
	void anEndedRunShowsItsResultsChartsAndMachinesAndAnActiveOneGetsThemWhenItEnds() throws InterruptedException {
		// The parameters of AC-4: 60 minutes with g = 1.5, here at speed 500, about 7 s.
		String ac4 = start(60, 500, "1.5");
		waitForTheEnd(ac4);

		page.navigate(origin() + "/runs/" + ac4);
		assertThat(page.locator("app-run-view h1")).hasText("Run " + ac4);
		assertThat(page.locator("app-run-view dd[data-field=interval]")).hasText("1.5 min");

		// All six charts are drawn by the real Plotly.
		for (String chart : new String[] { "overheating", "packages-per-hour", "throughput", "time-per-package",
				"energy-over-time", "energy-per-machine" }) {
			assertThat(page.locator("app-run-results [data-chart=" + chart + "] .js-plotly-plot .main-svg").first())
					.isVisible(new LocatorAssertions.IsVisibleOptions().setTimeout(20_000));
		}
		assertThat(page.locator("app-run-results .js-plotly-plot")).hasCount(6);
		// Bars: six machines, one hour, two compared values twice, and sixty minutes.
		assertThat(page.locator("[data-chart=overheating] .point")).hasCount(6);
		assertThat(page.locator("[data-chart=packages-per-hour] .point")).hasCount(1);
		assertThat(page.locator("[data-chart=throughput] .point")).hasCount(2);
		assertThat(page.locator("[data-chart=energy-over-time] .point")).hasCount(60);
		assertThat(page.locator("[data-chart=energy-over-time] h3")).hasText("Total energy per simulated minute");
		// Counts and hours are whole: the axes say so, and no label comes twice.
		assertThat(page.locator("[data-chart=overheating] .ytick text")).hasText(new String[] { "0", "1", "2" });
		assertThat(page.locator("[data-chart=packages-per-hour] .xtick text")).hasText(new String[] { "0" });

		// The values of AC-4.
		assertThat(figure("expected")).hasText("40");
		assertThat(figure("generated")).hasText("36");
		assertThat(figure("completed")).hasText("33");
		assertThat(figure("real-throughput")).hasText("36.00 packages/h");
		assertThat(figure("real-time")).hasText("1.67 min");
		assertThat(figure("total-energy")).hasText(Pattern.compile("^\\d+\\.\\d{2} Wh$"));
		double energy = Double.parseDouble(figure("total-energy").innerText().replace(" Wh", ""));
		assertEquals(293.40, energy, 293.40 * 0.05);
		assertThat(page.locator("[data-chart=packages-per-hour] figcaption")).hasText("hour 0: 36.");

		// The table, and the machine that overheated most.
		Locator rows = page.locator("app-run-results .machines tbody tr");
		assertThat(rows).hasCount(6);
		for (Machine machine : Machine.values()) {
			assertThat(rows.nth(machine.ordinal()).locator("th")).hasText(machine.machineName());
		}
		assertThat(rows.nth(Machine.VACUUM_GRIPPER_01.ordinal()).locator("td").nth(3)).hasText("2");
		assertThat(page.locator("app-run-results .most-overheated"))
				.hasText("VacuumGripper01 overheated most often: 2 events.");

		// The values of the series, on demand.
		assertThat(page.locator("app-run-results details table")).hasCount(0);
		page.locator("app-run-results details summary").click();
		assertThat(page.locator("[data-values=energy-per-minute] tbody tr")).hasCount(60);
		assertThat(page.locator("[data-values=energy-per-hour] tbody tr")).hasCount(1);

		// In a narrow window the page does not scroll sideways, the charts and the table fit or scroll.
		page.setViewportSize(390, 780);
		page.waitForFunction("() => [...document.querySelectorAll('app-run-results .js-plotly-plot .main-svg')]"
				+ ".every(svg => svg.getBoundingClientRect().right <= window.innerWidth)");
		assertEquals(0, page.evaluate(
				"() => document.documentElement.scrollWidth - document.documentElement.clientWidth"));
		page.setViewportSize(1280, 720);

		// An active run says that its results come, and shows them by itself when it ends.
		String active = start(150, 60, "1.0");
		page.navigate(origin() + "/runs/" + active);
		assertThat(page.locator("app-run-view h1")).hasText("Run " + active + " Active");
		assertThat(page.locator("app-run-view .pending")).containsText("Its results appear here when it ends.");
		assertThat(page.locator("app-run-view dd[data-field=interval]")).hasText("1.0 min");
		assertThat(page.locator("app-run-results")).hasCount(0);
		page.evaluate("() => { window.notReloaded = true; }");

		APIResponse stopped = page.request().post(origin() + "/api/simulation/stop");
		assertEquals(200, stopped.status(), stopped.text());

		assertThat(page.locator("app-run-view h1")).hasText("Run " + active);
		assertThat(page.locator("app-run-results .js-plotly-plot")).hasCount(6);
		assertThat(page.locator("app-run-results .machines tbody tr")).hasCount(6);
		assertThat(page.locator("app-run-view .pending")).hasCount(0);
		assertTrue((Boolean) page.evaluate("() => window.notReloaded === true"), "the page was reloaded");

		page.navigate(origin() + "/runs/999999");
		assertThat(page.locator("app-run-view h1")).hasText("Run not found");
		assertThat(page.locator("app-run-results")).hasCount(0);
		assertNothingWentWrongBesidesARefusedView(404, "/api/runs/999999");
	}

	private Locator figure(String field) {
		return page.locator("app-run-results dd[data-field=" + field + "]");
	}

	private String start(int minutes, int speed, String interval) {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":1.0");
		}
		String body = "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + interval
				+ ",\"machinePowerMultipliers\":{" + multipliers + "}}";
		APIResponse response = page.request().post(origin() + "/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		assertEquals(201, response.status(), response.text());
		return response.text().replaceAll("\\D", "");
	}

	private void waitForTheEnd(String id) throws InterruptedException {
		long deadline = System.nanoTime() + 40_000_000_000L;
		while (page.request().get(origin() + "/api/simulation").text().contains("\"running\":true")) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("run " + id + " did not end");
			}
			Thread.sleep(200);
		}
	}
}
