package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.RequestOptions;
import com.microsoft.playwright.Page;

import org.junit.jupiter.api.Test;
import org.springframework.test.annotation.DirtiesContext;

/** SIM-8 in a real browser: the tracking view during a run and after it. */
// The test stores a run.
@DirtiesContext
class PackageTrackingBrowserTest extends BrowserTest {

	private static final Pattern PLACE = Pattern.compile(
			"(SortingLine01|VacuumGripper0[12]|ConveyorBelt01|MultiProcessing01|HighBay01|completed)");

	@Test
	void theTrackingViewFollowsThePackagesOfARun() {
		page.navigate(origin() + "/");
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Tracking")).click();
		assertThat(page.locator("app-tracking h1")).hasText("Package tracking");
		assertThat(page.locator("app-tracking .notice")).containsText("Tracking is available during a run.");
		assertThat(page.locator("app-tracking table")).hasCount(0);
		page.evaluate("() => { window.notReloaded = true; }");

		// 150 simulated minutes at speed 100 take 90 s, far longer than this test.
		start(100);

		Locator first = page.locator("app-tracking tbody tr[data-package='0']");
		assertThat(first).hasCount(1);
		assertThat(first.locator("th")).hasText("0");
		assertThat(first.locator("td").nth(0)).hasText(Pattern.compile("^\\s*(RED|BLUE|WHITE)\\s*$"));
		assertThat(first.locator("td").nth(1)).hasText(PLACE);
		assertThat(first.locator("td").nth(2)).hasText(Pattern.compile("^\\s*\\d{1,3} %\\s*$"));
		// Nothing is completed for 173 simulated seconds, which are under 2 s here.
		assertThat(page.locator("app-tracking [data-field=lead-time]")).hasText("—");
		assertThat(page.locator("app-tracking [data-field=throughput]"))
				.hasText(Pattern.compile("^\\d+\\.\\d{2} packages/h$"));

		// The first package goes on to be completed, and the statistics follow.
		assertThat(first.locator("td").nth(1)).hasText("completed");
		assertThat(first.locator("td").nth(2)).hasText("100 %");
		assertThat(page.locator("app-tracking [data-field=lead-time]"))
				.hasText(Pattern.compile("^\\d+\\.\\d{2} s$"));
		for (String colour : new String[] { "RED", "BLUE", "WHITE" }) {
			assertThat(page.locator("app-tracking [data-field=colour-" + colour + "]"))
					.hasText(Pattern.compile("^\\d+$"));
		}
		// Read in one step: the colour counts are those of all packages, here all of them listed, newest first.
		page.waitForFunction("() => {"
				+ " const rows = [...document.querySelectorAll('app-tracking tbody tr')];"
				+ " const counted = ['RED', 'BLUE', 'WHITE'].reduce((sum, colour) => sum + Number("
				+ "   document.querySelector(`app-tracking [data-field=colour-${colour}]`).textContent), 0);"
				+ " return rows.length > 1 && counted === rows.length"
				+ "   && rows.every((row, i) => Number(row.dataset.package) === rows.length - 1 - i); }");

		APIResponse stopped = page.request().post(origin() + "/api/simulation/stop");
		assertEquals(200, stopped.status(), stopped.text());

		assertThat(page.locator("app-tracking .notice")).containsText("Tracking is available during a run.");
		assertThat(page.locator("app-tracking table")).hasCount(0);
		assertThat(page.locator("app-tracking .statistics")).hasCount(0);
		assertEquals(true, page.evaluate("() => window.notReloaded === true"), "the page was reloaded");
		assertNothingWentWrong();
	}

	private void start(int speed) {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":1.0");
		}
		String body = "{\"simulationDays\":0,\"simulationHours\":2,\"simulationMinutes\":30,\"speedMultiplier\":"
				+ speed + ",\"packageGenerationInterval\":1.0,\"machinePowerMultipliers\":{" + multipliers + "}}";
		APIResponse response = page.request().post(origin() + "/api/simulation/start",
				RequestOptions.create().setHeader("Content-Type", "application/json").setData(body));
		assertEquals(201, response.status(), response.text());
	}
}
