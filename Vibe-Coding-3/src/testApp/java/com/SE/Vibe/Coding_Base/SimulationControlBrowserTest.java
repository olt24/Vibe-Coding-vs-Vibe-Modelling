package com.SE.Vibe.Coding_Base;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.regex.Pattern;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;

import org.junit.jupiter.api.Test;
import org.springframework.test.annotation.DirtiesContext;

/** SIM-1, SIM-3, SIM-4, SIM-6 and SIM-7 in a real browser with two tabs. */
// The test stores a run.
@DirtiesContext
class SimulationControlBrowserTest extends BrowserTest {

	private static final Pattern NOT_ZERO = Pattern.compile("^(?!0:00:00$)\\d+:\\d{2}:\\d{2}$");

	@Test
	void aRunIsStartedFollowedOnEveryViewRefusedASecondTimeAndStopped() {
		page.navigate(origin() + "/simulation");
		assertThat(page.locator("h1")).hasText("Simulation");
		assertThat(page.locator("[data-field=simulated-duration]")).hasText("T = 150 min");
		assertThat(page.locator("[data-field=real-duration]")).containsText("1:15:00");
		assertThat(stopButton(page)).isDisabled();

		// The second tab is open before the run starts, on the monitoring view.
		Page second = openWatchedPage();
		second.navigate(origin() + "/");
		assertThat(second.locator("app-machine-card")).hasCount(6);
		assertThat(indicator(second)).hasCount(0);
		second.evaluate("() => { window.notReloaded = true; }");

		// 150 simulated minutes at speed 60 take two and a half minutes, far longer than this test.
		field(page, "speed").fill("60");
		assertThat(page.locator("[data-field=real-duration]")).containsText("0:02:30");
		startButton(page).click();

		assertThat(page.locator(".outcome")).hasText(Pattern.compile("^\\s*Run \\d+ started\\.\\s*$"));
		String runId = page.locator(".outcome").innerText().replaceAll("\\D", "");
		assertThat(progress(page, "total")).hasText("2:30:00");
		assertThat(progress(page, "elapsed")).hasText(NOT_ZERO);
		assertThat(progress(page, "expected")).hasText("150");
		assertThat(progress(page, "generated")).hasText(Pattern.compile("^[1-9]\\d*$"));
		assertThat(progress(page, "completed")).hasText(Pattern.compile("^\\d+$"));
		assertThat(progress(page, "overheating")).hasText(Pattern.compile("^\\d+$"));
		assertThat(progress(page, "percentage")).hasText(Pattern.compile("^\\d+\\.\\d %$"));
		assertThat(stopButton(page)).isEnabled();

		// Another route still shows that the run is active and how far it is, and so does the other tab.
		Pattern active = Pattern.compile("Run " + runId + " active · \\d+\\.\\d %");
		page.getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Monitoring")).click();
		assertThat(page.locator("app-schematic")).hasCount(1);
		assertThat(indicator(page)).hasText(active);
		assertThat(indicator(second)).hasText(active);
		String before = indicator(page).innerText();
		assertThat(indicator(page)).not().hasText(before);

		// A second start, from the second tab.
		indicator(second).click();
		assertThat(second.locator("h1")).hasText("Simulation");
		assertThat(progress(second, "total")).hasText("2:30:00");
		startButton(second).click();
		assertThat(second.locator(".outcome"))
				.hasText("Run " + runId + " is active. Stop it before starting another.");
		assertThat(second.locator("app-run-progress h2")).hasText("Run " + runId + " is active");

		// Back on the first tab the entered values are still there.
		indicator(page).click();
		assertThat(field(page, "speed")).hasValue("60");
		assertThat(progress(page, "elapsed")).hasText(NOT_ZERO);

		stopButton(page).click();
		assertThat(page.locator(".outcome")).hasText("Run " + runId + " stopped.");
		for (Page tab : new Page[] { page, second }) {
			assertThat(tab.locator(".ended")).hasText("Run " + runId + " has ended and its results are stored.");
			assertThat(tab.locator("app-run-progress")).hasCount(0);
			assertThat(indicator(tab)).hasCount(0);
			assertThat(stopButton(tab)).isDisabled();
		}
		// "Run N is active" is no longer true, so the second tab no longer says it.
		assertThat(second.locator(".outcome")).hasCount(0);
		assertEquals(true, second.evaluate("() => window.notReloaded === true"), "the second tab was reloaded");
		assertNothingWentWrongBesidesOneRefusal(409, "/api/simulation/start");
	}

	private static Locator field(Page tab, String name) {
		return tab.locator("app-simulation input[name=" + name + "]");
	}

	private static Locator startButton(Page tab) {
		return tab.locator("app-simulation button.start");
	}

	private static Locator stopButton(Page tab) {
		return tab.locator("app-simulation button.stop");
	}

	private static Locator progress(Page tab, String name) {
		return tab.locator("app-run-progress [data-field=" + name + "]");
	}

	private static Locator indicator(Page tab) {
		return tab.locator("app-root .run-indicator");
	}
}
