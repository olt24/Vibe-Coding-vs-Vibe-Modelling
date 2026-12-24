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

class TrackingBrowserTest extends BrowserTest {

	/** 150 minutes at 100 times real time: the first package is stored after about two seconds. */
	private static final String RUN = """
			{"simulationDays": 0, "simulationHours": 2, "simulationMinutes": 30, "speedMultiplier": 100,
			 "packageGenerationInterval": 1.0, "machinePowerMultipliers": {"SortingLine01": 1.0,
			 "VacuumGripper02": 1.0, "ConveyorBelt01": 1.0, "VacuumGripper01": 1.0, "MultiProcessing01": 1.0,
			 "HighBay01": 1.0}}""";

	/** Whether what the view shows, read in one go, fits together. */
	private static final String CONSISTENT = """
			() => {
				const number = selector => Number(document.querySelector(selector).textContent.trim());
				const heading = document.querySelector('app-tracking section h2').textContent;
				const all = Number(heading.match(/All (\\d+) packages/)[1]);
				const ids = [...document.querySelectorAll('app-tracking tbody tr')]
						.map(row => Number(row.dataset.package));
				return ['RED', 'BLUE', 'WHITE'].reduce((sum, c) => sum + number(`[data-statistic="${c}"] dd`), 0) === all
						&& ids.length === Math.min(all, 100)
						&& ids.every((id, i) => id === all - 1 - i);
			}""";

	@Test
	void listsThePackagesOfARunWithTheirStatistics() {
		page.navigate("/");
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Tracking")).click();
		Locator unavailable = page.getByText("Package tracking is available during a simulation run.");
		assertThat(unavailable).isVisible();
		assertThat(page.locator("app-tracking table")).hasCount(0);

		APIResponse started = page.request().post("/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(RUN));
		Assertions.assertEquals(201, started.status(), started.text());

		assertThat(page.locator("app-tracking .source")).containsText("simulation run 1");
		Locator first = page.locator("app-tracking tbody tr[data-package='0']");
		assertThat(first.locator("th")).hasText("0");
		assertThat(first.locator("td").nth(0)).hasText(Pattern.compile("^\\s*(RED|BLUE|WHITE)\\s*$"));
		// It reaches the end of the path while the view watches.
		assertThat(first.locator("td").nth(1)).hasText("completed",
				new LocatorAssertions.HasTextOptions().setTimeout(20_000));
		assertThat(first.locator("td").nth(2)).hasText("100 %");
		assertThat(statistic("lead-time")).hasText(Pattern.compile("^\\d+\\.\\d\\d s$"));
		assertThat(statistic("throughput")).hasText(Pattern.compile("^\\d+\\.\\d\\d packages/h$"));
		assertThat(page.locator("app-tracking .listed")).containsText("newest first");
		Assertions.assertEquals(Boolean.TRUE, page.evaluate(CONSISTENT), "counts and rows fit together");
		String heading = page.locator("app-tracking section h2").textContent();
		assertThat(page.locator("app-tracking section h2")).not().hasText(heading);
		Assertions.assertEquals(Boolean.TRUE, page.evaluate(CONSISTENT), "and still do later");

		Assertions.assertEquals(200, page.request().post("/api/simulation/stop").status());

		assertThat(unavailable).isVisible();
		assertThat(page.locator("app-tracking table")).hasCount(0);
		assertThat(page.locator("app-tracking dl")).hasCount(0);
		Assertions.assertTrue(pageErrors.isEmpty(), () -> "page errors: " + pageErrors);
	}

	private Locator statistic(String name) {
		return page.locator("app-tracking [data-statistic='" + name + "'] dd");
	}
}
