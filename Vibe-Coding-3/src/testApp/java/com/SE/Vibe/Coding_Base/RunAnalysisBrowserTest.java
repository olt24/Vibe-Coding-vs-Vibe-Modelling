package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.RequestOptions;

import org.junit.jupiter.api.Test;
import org.springframework.test.annotation.DirtiesContext;

/** ANA-1 and ANA-2 in a real browser, with four runs. */
// The test stores runs.
@DirtiesContext
class RunAnalysisBrowserTest extends BrowserTest {

	private static final Pattern DATE_TIME = Pattern.compile("^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$");
	private static final Pattern CLOCK = Pattern.compile("^\\d+:\\d{2}:\\d{2}$");
	private static final Pattern TWO_DECIMALS = Pattern.compile("^\\d+\\.\\d{2}$");
	private static final Pattern DIFFERENCE = Pattern.compile("^(\\+|-)?\\d+\\.\\d{2} %$");

	@Test
	void fourRunsAreListedNewestFirstOpenedAndTheThreeNewestCompared() throws InterruptedException {
		// Each ten simulated minutes at speed 500, about a second. The second changes two multipliers.
		List<String> runs = new ArrayList<>();
		runs.add(run("1.0"));
		runs.add(run("2.5", "VacuumGripper01", "ConveyorBelt01"));
		runs.add(run("3.0"));
		runs.add(run("4.0", "HighBay01"));

		page.navigate(origin() + "/");
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Runs")).click();
		assertThat(page.locator("app-run-list h1")).hasText("Runs");
		page.evaluate("() => { window.notReloaded = true; }");

		// Newest first, with the summary of each.
		Locator rows = page.locator("app-run-list tbody tr");
		assertThat(rows).hasCount(4);
		for (int i = 0; i < 4; i++) {
			assertThat(rows.nth(i).locator("th a")).hasText("Run " + runs.get(3 - i));
		}
		assertThat(rows.locator(".interval")).hasText(new String[] { "4.0", "3.0", "2.5", "1.0" });
		assertThat(rows.locator(".changed")).hasText(new String[] { "1", "0", "2", "0" });
		assertThat(rows.locator(".speed")).hasText(new String[] { "500", "500", "500", "500" });
		assertThat(rows.nth(0).locator(".started")).hasText(DATE_TIME);
		assertThat(rows.nth(0).locator(".duration")).hasText(CLOCK);
		assertThat(page.locator("app-run-list .position")).hasText("Page 1 of 1 · 4 runs");

		// Selecting the second run opens it with its parameters.
		String second = runs.get(1);
		rows.nth(2).locator(".speed").click();
		assertThat(page).hasURL(origin() + "/runs/" + second);
		assertThat(page.locator("app-run-view h1")).hasText("Run " + second);
		assertThat(page.locator("app-run-view dd[data-field=duration]")).hasText("0 d 0 h 10 min (10 min)");
		assertThat(page.locator("app-run-view dd[data-field=interval]")).hasText("2.5 min");
		assertThat(page.locator("app-run-view .multipliers [data-machine=ConveyorBelt01] dd")).hasText("1.5");
		assertThat(page.locator("app-run-view .multipliers [data-machine=SortingLine01] dd")).hasText("1.0");

		// Back to the list, and on to the comparison: exactly the three newest.
		page.locator("app-run-view .back a").click();
		page.locator("app-run-list a.compare").click();
		assertThat(page).hasURL(origin() + "/runs/compare");
		assertThat(page.locator("app-run-comparison thead th a")).hasText(
				new String[] { "Run " + runs.get(3), "Run " + runs.get(2), "Run " + second });
		for (int column = 0; column < 3; column++) {
			assertThat(value("started", column)).hasText(DATE_TIME);
			assertThat(value("duration", column)).hasText(CLOCK);
			assertThat(value("per-hour", column)).hasText(TWO_DECIMALS);
			assertThat(value("energy", column)).hasText(TWO_DECIMALS);
			assertThat(value("generated", column)).hasText(Pattern.compile("^\\d+$"));
			assertThat(value("difference", column)).hasText(DIFFERENCE);
		}
		// 10 minutes with g = 4.0, 3.0 and 2.5.
		assertThat(page.locator("tr[data-field=expected] td")).hasText(new String[] { "3", "4", "4" });

		// The list follows a run that starts and ends while it is open.
		page.locator("app-run-comparison .back a").click();
		assertThat(rows).hasCount(4);
		String live = start(150, "1.0");
		assertThat(rows).hasCount(5);
		assertThat(rows.nth(0).locator("th")).hasText("Run " + live + " Active");
		assertThat(rows.nth(0).locator(".duration")).hasText("—");
		APIResponse stopped = page.request().post(origin() + "/api/simulation/stop");
		assertEquals(200, stopped.status(), stopped.text());
		assertThat(rows.nth(0).locator("th")).hasText("Run " + live);
		assertThat(rows.nth(0).locator(".duration")).hasText(CLOCK);
		assertEquals(true, page.evaluate("() => window.notReloaded === true"), "the page was reloaded");

		// In a narrow window every link of the top bar stays on the screen, and no view scrolls sideways.
		page.setViewportSize(390, 780);
		for (String path : new String[] { "/", "/simulation", "/tracking", "/runs", "/runs/compare",
				"/runs/" + second }) {
			page.navigate(origin() + path);
			assertThat(page.locator("main h1")).isVisible();
			assertThat(page.locator("nav[aria-label=Main] a")).hasCount(4);
			assertEquals(true,
					page.evaluate("() => [...document.querySelectorAll('nav[aria-label=Main] a')]"
							+ ".every(a => a.getBoundingClientRect().left >= 0"
							+ " && a.getBoundingClientRect().right <= window.innerWidth)"),
					"a link of the top bar is off the screen at " + path);
			assertEquals(0,
					page.evaluate(
							"() => document.documentElement.scrollWidth - document.documentElement.clientWidth"),
					"the page scrolls sideways at " + path);
		}

		// An address of no run, opened directly.
		page.navigate(origin() + "/runs/999999");
		assertThat(page.locator("app-run-view h1")).hasText("Run not found");
		assertNothingWentWrongBesidesARefusedView(404, "/api/runs/999999");
	}

	private Locator value(String field, int column) {
		return page.locator("app-run-comparison tr[data-field=" + field + "] td").nth(column);
	}

	/** A whole run of ten minutes at speed 500; returns its ID. */
	private String run(String interval, String... faster) throws InterruptedException {
		String id = start(10, interval, faster);
		long deadline = System.nanoTime() + 20_000_000_000L;
		while (page.request().get(origin() + "/api/simulation").text().contains("\"running\":true")) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("run " + id + " did not end");
			}
			Thread.sleep(100);
		}
		return id;
	}

	/** Starts a run at speed 500, the given machines at multiplier 1.5. */
	private String start(int minutes, String interval, String... faster) {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":").append(List.of(faster).contains(machine.machineName()) ? "1.5" : "1.0");
		}
		// The long run must outlast the checks made while it is active.
		int speed = minutes > 10 ? 60 : 500;
		String body = "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + interval
				+ ",\"machinePowerMultipliers\":{" + multipliers + "}}";
		APIResponse response = page.request().post(origin() + "/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		assertEquals(201, response.status(), response.text());
		return response.text().replaceAll("\\D", "");
	}
}
